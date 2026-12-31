import { readdir, readFile } from 'node:fs/promises'
import { join, parse } from 'node:path'
import {
  STATUSES,
  type Chapter,
  type ComicPage,
  type Status,
} from '../../src/data/chapter.ts'
import {
  isUsableImage,
  listFolders,
  measurePicture,
  reviewPicture,
  toFolderName,
  type FileProblem,
} from './files.ts'
import { readLabelledText, type Problem } from './labelledText.ts'

export interface ChapterContent {
  /** In reading order. Pictures are paths of files. */
  chapters: readonly Chapter[]
  problems: readonly FileProblem[]
}

const LABELS = ['Title', 'Date', 'Status', 'Tags', 'Description']

/** Pictures by nature, but not ones that browsers or the site can show. */
const OTHER_IMAGE_TYPES =
  /\.(gif|heic|heif|avif|tiff?|bmp|svg|psd|clip|kra|procreate|pdf)$/i

const COVER = { width: 465, height: 196, shape: 'wide, about 7 by 3' }

/** Reads one folder per Chapter. */
export async function readChapters(root: string): Promise<ChapterContent> {
  const problems: FileProblem[] = []
  const chapters: Chapter[] = []
  const folderById = new Map<string, string>()

  const folders = await listFolders(root, 'Chapter', problems)
  for (const name of folders) {
    const path = join(root, name)
    const id = readId(name)
    if (id === undefined) {
      problems.push({
        severity: 'error',
        path,
        message: `Folder names must start with the Chapter's number, then lowercase letters, numbers and hyphens, such as "${suggestName(name)}".`,
      })
      continue
    }

    const other = folderById.get(id)
    if (other) {
      problems.push({
        severity: 'error',
        path,
        message: `Chapter ${id} is already in the folder "${other}". Give one of them another number.`,
      })
    }
    folderById.set(id, name)

    const chapter = await readFolder(path, id, problems)
    if (chapter) chapters.push(chapter)
  }

  if (folders.length === 0) {
    problems.push({
      severity: 'error',
      path: root,
      message: 'The site needs at least one Chapter.',
    })
  }

  chapters.sort((a, b) => Number(a.id) - Number(b.id))
  return { chapters, problems }
}

/** "Ch 3 Movie Night" could be "3-movie-night". */
function suggestName(folder: string): string {
  const number = /\d+/.exec(folder)?.[0]
  const rest = toFolderName(folder.replace(number ?? '', ' ')).replace(
    /^ch(apter)?(-|$)/,
    '',
  )
  return [number ?? '12', rest].filter(Boolean).join('-')
}

/** "02-karaoke" is Chapter 2. */
function readId(folder: string): string | undefined {
  const digits = /^(\d+)(-[a-z0-9]+)*$/.exec(folder)?.[1]
  return digits && String(Number(digits))
}

/** Undefined if there is too little to go on. */
async function readFolder(
  folder: string,
  id: string,
  problems: FileProblem[],
): Promise<Chapter | undefined> {
  const files = (await readdir(folder)).filter((file) => !file.startsWith('.'))
  const textFile = files.find((file) => file.toLowerCase() === 'chapter.md')
  const { pages, cover, hasPageFiles } = await readPictures(
    folder,
    files.filter((file) => file !== textFile),
    problems,
  )

  if (!textFile) {
    problems.push({
      severity: 'error',
      path: folder,
      message: 'There is no chapter.md. Copy the one in the _template folder.',
    })
    return undefined
  }

  const path = join(folder, textFile)
  const report = (
    severity: Problem['severity'],
    message: string,
    line?: number,
  ) => problems.push({ severity, path, message, line })

  const text = readLabelledText(await readFile(path, 'utf8'), LABELS, {
    hasBody: false,
  })
  for (const { severity, message, line } of text.problems) {
    report(severity, message, line)
  }
  if (text.body.length > 0) {
    report('note', 'Text below the --- line is not shown yet.')
  }

  const get = (label: string) => text.values.get(label)?.value

  const title = get('Title')
  if (!title) report('error', 'The "Title:" line is missing or empty.')

  let status: Status | undefined = 'In Progress'
  const statusLine = text.values.get('Status')
  if (statusLine) {
    status = STATUSES.find(
      (known) => known.toLowerCase() === statusLine.value.toLowerCase(),
    )
    if (!status) {
      report(
        'error',
        `"Status" must be ${STATUSES.join(' or ')}.`,
        statusLine.line,
      )
    }
  }

  if (!hasPageFiles) {
    report('note', 'Shows a placeholder until there are comic pages.')
  }

  if (!title || !status) return undefined
  return {
    id,
    title,
    date: get('Date') ?? '',
    description: get('Description') ?? '',
    status,
    tags: [
      ...new Set(
        (get('Tags') ?? '')
          .split(',')
          .map((tag) => tag.trim())
          .filter(Boolean),
      ),
    ],
    pages,
    cover,
  }
}

/** The cover, and every other picture as a Comic page. */
async function readPictures(
  folder: string,
  files: readonly string[],
  problems: FileProblem[],
): Promise<{ pages: ComicPage[]; cover?: string; hasPageFiles: boolean }> {
  const pages: ComicPage[] = []
  let cover: string | undefined

  const byName = new Map<string, string[]>()
  for (const file of files) {
    if (!isUsableImage(file) && !OTHER_IMAGE_TYPES.test(file)) {
      problems.push({
        severity: 'note',
        path: join(folder, file),
        message: 'Not used. The site looks for chapter.md and pictures only.',
      })
      continue
    }
    const name = parse(file).name.toLowerCase()
    byName.set(name, [...(byName.get(name) ?? []), file])
  }

  // Page 10 comes after page 2, with or without zeros in front.
  const inOrder = [...byName].sort(([a], [b]) =>
    a.localeCompare(b, 'en', { numeric: true }),
  )
  for (const [name, sameName] of inOrder) {
    if (sameName.length > 1) {
      problems.push({
        severity: 'error',
        path: folder,
        message: `Keep only one of these: ${sameName.join(', ')}.`,
      })
      continue
    }
    const path = join(folder, sameName[0])
    const size = await measurePicture(path, problems)
    if (!size) continue
    if (name === 'cover') {
      cover = path
      reviewPicture(path, size, COVER, problems)
      continue
    }
    pages.push({ src: path, ...size })
    if (size.width < 640) {
      problems.push({
        severity: 'note',
        path,
        message: `May look blurry: it is ${size.width} wide, and at least 640 is best.`,
      })
    }
  }
  // True even if the files have mistakes, which are reported on their own.
  const hasPageFiles = inOrder.some(([name]) => name !== 'cover')
  return { pages, cover, hasPageFiles }
}
