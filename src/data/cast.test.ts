import assert from 'node:assert/strict'
import { test } from 'node:test'
import '../../tools/testing/stubContent.ts'

const { cast, characterPath, findCharacter, storiesOf } =
  await import('./cast.ts')

test('every Character is found by id and has their own path', () => {
  for (const character of cast) {
    assert.equal(findCharacter(character.id), character)
  }
  assert.equal(new Set(cast.map(characterPath)).size, cast.length)
})

test('an unknown or missing id finds nobody', () => {
  assert.equal(findCharacter('no-such-character'), undefined)
  assert.equal(findCharacter(undefined), undefined)
})

test('Stories are the Chapters tagged with the name', () => {
  const [drMorphine, nobody] = cast
  const stories = storiesOf(drMorphine)
  assert.ok(stories.length > 0)
  for (const story of stories) assert.ok(story.tags.includes(drMorphine.name))
  assert.deepEqual(storiesOf(nobody), [])
})
