import { readdir, readFile } from 'node:fs/promises'
import { join, parse } from 'node:path'
import {
  DANGER_LEVELS,
  type Character,
  type DangerLevel,
} from '../../src/data/character.ts'
import {
  listFolders,
  measurePicture,
  reviewPicture,
  toFolderName,
  type FileProblem,
} from './files.ts'
import { readLabelledText, type Problem } from './labelledText.ts'

export interface CastContent {
  /** In the order of the cast page. Pictures are paths of files. */
  cast: readonly Character[]
  problems: readonly FileProblem[]
}

const FACTS = ['Classification', 'Occupation', 'Age', 'Height', 'Species']
const LABELS = [
  'Name',
  'Title',
  'Order',
  ...FACTS,
  'Danger Level',
  'Character Ref',
  'Toyhouse',
  'Artist',
  'Artist Link',
]

/** Shape and smallest sharp size of each picture. */
const PICTURES = {
  thumbnail: { width: 360, height: 360, shape: 'square' },
  portrait: { width: 320, height: 1120, shape: 'tall and narrow, about 2 by 7' },
}

type Entry = { character: Character; order: number; path: string }

/** Reads one folder per Character. */
export async function readCast(root: string): Promise<CastContent> {
  const problems: FileProblem[] = []
  const entries: Entry[] = []

  for (const name of await listFolders(root, 'character', problems)) {
    const entry = await readFolder(join(root, name), name, problems)
    if (entry) entries.push(entry)
  }

  const byName = new Map<string, Entry>()
  for (const entry of entries) {
    const { name } = entry.character
    const other = byName.get(name.toLowerCase())
    if (other) {
      problems.push({
        severity: 'error',
        path: entry.path,
        message: `The name "${name}" is already used by the folder "${other.character.id}".`,
      })
    }
    byName.set(name.toLowerCase(), entry)
  }

  entries.sort(
    (a, b) =>
      a.order - b.order || a.character.name.localeCompare(b.character.name),
  )
  return { cast: entries.map(({ character }) => character), problems }
}

/** Undefined if there is too little to go on. */
async function readFolder(
  folder: string,
  id: string,
  problems: FileProblem[],
): Promise<Entry | undefined> {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) {
    const better = toFolderName(id)
    problems.push({
      severity: 'error',
      path: folder,
      message:
        'Folder names can only have lowercase letters, numbers and hyphens.' +
        (better ? ` Rename it to "${better}".` : ''),
    })
  }

  const files = await readdir(folder)
  const bioFile = files.find((file) => file.toLowerCase() === 'bio.md')
  const thumbnail = await findPicture(folder, files, 'thumbnail', problems)
  const portrait = await findPicture(folder, files, 'portrait', problems)

  for (const file of files) {
    const known = ['bio', 'thumbnail', 'portrait'].includes(
      parse(file).name.toLowerCase(),
    )
    if (!known && !file.startsWith('.')) {
      problems.push({
        severity: 'note',
        path: join(folder, file),
        message:
          'Not used. The site looks for bio.md, thumbnail and portrait only.',
      })
    }
  }

  if (!bioFile) {
    problems.push({
      severity: 'error',
      path: folder,
      message: 'There is no bio.md. Copy the one in the _template folder.',
    })
    return undefined
  }

  const path = join(folder, bioFile)
  const text = readLabelledText(await readFile(path, 'utf8'), LABELS)
  const report = (
    severity: Problem['severity'],
    message: string,
    line?: number,
  ) => problems.push({ severity, path, message, line })
  for (const { severity, message, line } of text.problems) {
    report(severity, message, line)
  }

  const get = (label: string) => text.values.get(label)?.value
  const getUrl = (label: string) => {
    const found = text.values.get(label)
    if (!found || isWebAddress(found.value)) return found?.value
    report(
      'error',
      `"${label}" needs a full web address, starting with https://`,
      found.line,
    )
  }

  const order = text.values.get('Order')
  if (order && !Number.isFinite(Number(order.value))) {
    report('error', '"Order" must be a number, such as 10.', order.line)
  }

  let danger: Character['danger']
  const dangerLine = text.values.get('Danger Level')
  if (dangerLine) {
    danger = readDanger(dangerLine.value)
    if (!danger) {
      report(
        'error',
        `"Danger Level" must start with ${DANGER_LEVELS.join(', ')}.`,
        dangerLine.line,
      )
    }
  }

  const links: { label: string; url?: string }[] = []
  const reference = getUrl('Character Ref')
  const toyhouse = getUrl('Toyhouse')
  const artist = get('Artist')
  const artistUrl = getUrl('Artist Link')
  if (reference) links.push({ label: 'Character Ref.', url: reference })
  if (toyhouse) links.push({ label: 'Toyhou.se', url: toyhouse })
  if (artist) links.push({ label: artist, url: artistUrl })
  else if (artistUrl) {
    report(
      'note',
      '"Artist Link" is not shown without an "Artist".',
      text.values.get('Artist Link')?.line,
    )
  }

  const name = get('Name')
  if (!name) report('error', 'The "Name:" line is missing or empty.')

  if (!portrait || text.body.length === 0) {
    const missing = [
      !portrait && 'a portrait',
      text.body.length === 0 && 'text below the --- line',
    ].filter(Boolean)
    report('note', `Opens Coming Soon until there is ${missing.join(' and ')}.`)
  }

  if (!name || !thumbnail) return undefined
  return {
    path,
    order: order ? Number(order.value) : Infinity,
    character: {
      id,
      name,
      title: get('Title') ?? name,
      thumbnail,
      portrait,
      facts: FACTS.flatMap((label) => {
        const value = get(label)
        return value ? [{ label, value }] : []
      }),
      danger,
      links,
      bio: text.body,
    },
  }
}

function readDanger(value: string): Character['danger'] {
  const [, word, note] = /^(\p{L}*)\s*(.*)$/u.exec(value) ?? []
  const level: DangerLevel | undefined = DANGER_LEVELS.find(
    (known) => known.toLowerCase() === word?.toLowerCase(),
  )
  return level && { level, note }
}

function isWebAddress(value: string): boolean {
  return /^https?:\/\/[^\s/]+\.[^\s]+$/i.test(value) && URL.canParse(value)
}

/** The path of the picture. Only a missing thumbnail is an error. */
async function findPicture(
  folder: string,
  files: readonly string[],
  kind: keyof typeof PICTURES,
  problems: FileProblem[],
): Promise<string | undefined> {
  const named = files.filter((file) => parse(file).name.toLowerCase() === kind)
  if (named.length === 0) {
    if (kind === 'thumbnail') {
      problems.push({
        severity: 'error',
        path: folder,
        message: 'There is no thumbnail. Add thumbnail.png, .jpg or .webp.',
      })
    }
    return undefined
  }
  if (named.length > 1) {
    problems.push({
      severity: 'error',
      path: folder,
      message: `Keep only one of these: ${named.join(', ')}.`,
    })
    return undefined
  }

  const path = join(folder, named[0])
  const size = await measurePicture(path, problems)
  if (!size) return undefined
  reviewPicture(path, size, PICTURES[kind], problems)
  return path
}
