import { chapters } from 'virtual:chapters'
import type { Chapter } from './chapter.ts'

export interface ChapterInOrder {
  chapter: Chapter
  previous?: Chapter
  next?: Chapter
}

export const firstChapter: Chapter = chapters[0]
export const latestChapter: Chapter = chapters[chapters.length - 1]

/** Every Chapter, most recent first. */
export const newestFirst: readonly Chapter[] = chapters.toReversed()

/** The Chapter with its neighbours in reading order, or undefined if unknown. */
export function findChapter(id: string | undefined): ChapterInOrder | undefined {
  const index = chapters.findIndex((chapter) => chapter.id === id)
  if (index === -1) return undefined
  return {
    chapter: chapters[index],
    previous: chapters[index - 1],
    next: chapters[index + 1],
  }
}

/** Chapters carrying the Tag, most recent first. */
export function chaptersTagged(tag: string): readonly Chapter[] {
  return newestFirst.filter((chapter) => chapter.tags.includes(tag))
}

export function chapterPath(chapter: Chapter): string {
  return `/comics/${chapter.id}`
}
