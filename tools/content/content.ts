import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { Chapter } from '../../src/data/chapter.ts'
import type { Character } from '../../src/data/character.ts'
import type { FileProblem } from './files.ts'
import { readCast } from './readCast.ts'
import { readChapters } from './readChapters.ts'

export const CONTENT_FOLDER = fileURLToPath(
  new URL('../../content', import.meta.url),
)

export interface Content {
  /** Pictures are paths of files, here and in the Chapters. */
  cast: readonly Character[]
  chapters: readonly Chapter[]
  problems: readonly FileProblem[]
}

export async function readContent(root = CONTENT_FOLDER): Promise<Content> {
  const { cast, problems: inCast } = await readCast(join(root, 'cast'))
  const { chapters, problems: inChapters } = await readChapters(
    join(root, 'chapters'),
  )
  return {
    cast,
    chapters,
    problems: [
      ...inCast,
      ...inChapters,
      ...findUnusedNames(cast, chapters, join(root, 'chapters')),
    ],
  }
}

/** Notes Characters who are in no Chapter, often because of a typo in a Tag. */
function findUnusedNames(
  cast: readonly Character[],
  chapters: readonly Chapter[],
  chaptersFolder: string,
): FileProblem[] {
  const tags = new Set(chapters.flatMap((chapter) => chapter.tags))
  const names = new Set(cast.map(({ name }) => name))
  const letters = (text: string) =>
    text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')

  return cast
    .filter(({ name }) => !tags.has(name))
    .map(({ name, thumbnail }) => {
      const similar = [...tags].find(
        (tag) => !names.has(tag) && letters(tag) === letters(name),
      )
      return similar
        ? {
            severity: 'note',
            path: chaptersFolder,
            message: `The Tag "${similar}" should be written "${name}", like the character's name.`,
          }
        : {
            severity: 'note',
            path: dirname(thumbnail),
            message: `No Chapter has the Tag "${name}", so the page lists no Chapters.`,
          }
    })
}

export function describe({ path, line, message }: FileProblem): string {
  const place = relative(process.cwd(), path)
  return `${place}${line ? `, line ${line}` : ''}: ${message}`
}
