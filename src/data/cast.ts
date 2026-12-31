import { chaptersTagged, type Chapter } from './chapterArchive.ts'

export interface Character {
  /** Used in the page address. */
  id: string
  /** Must match the Tag used on Chapters: it decides the Character's Stories. */
  name: string
  pageTitle: string
  portrait: string
  /** Where to find the reference sheet. */
  reference: { label: string; url: string }
  bio: {
    intro: string
    classification: string
    dangerLevel: string
    /** Paragraphs shown after the classification. */
    notes: readonly string[]
  }
}

export const drMorphine: Character = {
  id: 'dr-morphine',
  name: 'Dr. Morphine',
  pageTitle: 'Everything Dr. Morphine <3',
  // Not an image import, so that Node can load this file in tests.
  portrait: new URL('../assets/dr-morphine.png', import.meta.url).href,
  reference: { label: 'Toyhou.se', url: 'https://toyhou.se/' },
  bio: {
    intro:
      "Contained within F.U.N facility, currently held in captivity under Director's supervision.",
    classification: 'B, C',
    dangerLevel: 'Vigil (keep watch/Moderate danger)',
    notes: [
      "The Alien arrived to the facility within an organic spacecraft. The spacecraft was separated, analyzed and is currently held in it's own containment chamber. Regularly fed by the staff. The alien is to remain separated from it or any illegal equipment previously found inside the creature.",
      'Multiple tools, weapons and illegal substances were confiscated under the judgement of Dr. Morgane.',
    ],
  },
}

/** Every Character with a page. */
export const cast: readonly Character[] = [drMorphine]

export function findCharacter(id: string | undefined): Character | undefined {
  return cast.find((character) => character.id === id)
}

export function characterPath(character: Character): string {
  return `/characters/${character.id}`
}

/** The Character's Stories, most recent first. */
export function storiesOf(character: Character): readonly Chapter[] {
  return chaptersTagged(character.name)
}
