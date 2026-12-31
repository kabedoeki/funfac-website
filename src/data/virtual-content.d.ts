// Made from the content folder by tools/content/plugin.ts.

declare module 'virtual:cast' {
  export const cast: readonly import('./character.ts').Character[]
}

declare module 'virtual:chapters' {
  type Chapter = import('./chapter.ts').Chapter
  /** In reading order. The content check makes sure there is at least one. */
  export const chapters: readonly [Chapter, ...Chapter[]]
}
