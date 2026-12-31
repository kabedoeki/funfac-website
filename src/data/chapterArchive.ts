export interface ComicPage {
  id: string
}

export interface Chapter {
  id: string
  /** Display text only: reading order comes from position in CHAPTERS. */
  date: string
  title: string
  description: string
  status: 'In Progress' | 'Complete'
  tags: readonly string[]
  pages: readonly ComicPage[]
  /** Wide picture that announces the Chapter. */
  cover?: string
}

export interface ChapterInOrder {
  chapter: Chapter
  previous?: Chapter
  next?: Chapter
}

/** In reading order: add new Chapters at the end. */
const CHAPTERS: readonly [Chapter, ...Chapter[]] = [
  {
    id: '1',
    date: 'Month 1, 2026',
    title: 'CHAPTER TITLE',
    description: 'Chapter description placeholder.',
    status: 'Complete',
    tags: ['Comic'],
    pages: [{ id: '1' }, { id: '2' }, { id: '3' }, { id: '4' }],
  },
  {
    id: '2',
    date: 'May 1 2026',
    title: 'Celebratory Karaoke, (Morphine x Morgane)',
    description:
      "The Entity side hosted a karaoke party to celebrate their milestone on controlling Director's adaptation... and a certain chemistry... bloomed.",
    status: 'In Progress',
    tags: ['Dr. Morphine', 'Dr. Morgane', 'Comic', 'Romance'],
    pages: [{ id: '5' }],
    // Not an image import, so that Node can load this file in tests.
    cover: new URL(
      '../assets/celebratory-karaoke-cover.webp',
      import.meta.url,
    ).href,
  },
]

export const firstChapter: Chapter = CHAPTERS[0]
export const latestChapter: Chapter = CHAPTERS[CHAPTERS.length - 1]

/** The Chapter with its neighbours in reading order, or undefined if unknown. */
export function findChapter(id: string | undefined): ChapterInOrder | undefined {
  const index = CHAPTERS.findIndex((chapter) => chapter.id === id)
  if (index === -1) return undefined
  return {
    chapter: CHAPTERS[index],
    previous: CHAPTERS[index - 1],
    next: CHAPTERS[index + 1],
  }
}

/** Chapters carrying the Tag, most recent first. */
export function chaptersTagged(tag: string): readonly Chapter[] {
  return CHAPTERS.filter((chapter) => chapter.tags.includes(tag)).reverse()
}

/** The Chapter's place in the reading order, from 1. */
export function chapterNumber(chapter: Chapter): number {
  return CHAPTERS.indexOf(chapter) + 1
}

export function allTags(): ReadonlySet<string> {
  return new Set(CHAPTERS.flatMap(({ tags }) => tags))
}

export function chapterPath(chapter: Chapter): string {
  return `/comics/${chapter.id}`
}
