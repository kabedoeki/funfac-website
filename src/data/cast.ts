import { cast } from 'virtual:cast'
import type { Chapter } from './chapter.ts'
import { chaptersTagged } from './chapterArchive.ts'
import type { Character } from './character.ts'

/** Every Character, in the order of the cast page. */
export { cast }

export function findCharacter(id: string | undefined): Character | undefined {
  return cast.find((character) => character.id === id)
}

/** The Character this Tag is the name of, if any. */
export function characterNamed(tag: string): Character | undefined {
  return cast.find((character) => character.name === tag)
}

export function characterPath(character: Character): string {
  return `/characters/${character.id}`
}

/** The Character's Stories, most recent first. */
export function storiesOf(character: Character): readonly Chapter[] {
  return chaptersTagged(character.name)
}
