export const STATUSES = ['In Progress', 'Complete'] as const

export type Status = (typeof STATUSES)[number]

export interface ComicPage {
  src: string
  width: number
  height: number
}

export interface Chapter {
  /** Place in the reading order, and used in the page address. */
  id: string
  title: string
  /** Display text only: the id decides the order. */
  date: string
  description: string
  status: Status
  tags: readonly string[]
  /** Empty until the pages are added. */
  pages: readonly ComicPage[]
  /** Wide picture that announces the Chapter. */
  cover?: string
}
