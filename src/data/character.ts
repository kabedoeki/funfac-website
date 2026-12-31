export const DANGER_LEVELS = ['Vigil', 'Rigid', 'Dire', 'Imminent'] as const

export type DangerLevel = (typeof DANGER_LEVELS)[number]

/** A stretch of text in one style. */
export interface TextRun {
  text: string
  style?: 'bold' | 'italic'
}

export type Paragraph = readonly TextRun[]

export interface Character {
  /** Used in the page address. */
  id: string
  /** Must match the Tag used on Chapters: it decides the Character's Stories. */
  name: string
  /** Heading of the bio page. */
  title: string
  /** Square picture for the cast page. */
  thumbnail: string
  /** Tall, narrow picture for the bio page. */
  portrait?: string
  facts: readonly { label: string; value: string }[]
  danger?: { level: DangerLevel; note: string }
  /** Without an address it is only a credit. */
  links: readonly { label: string; url?: string }[]
  /** Empty until it is written. */
  bio: readonly Paragraph[]
}
