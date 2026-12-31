import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { cast, characterPath, findCharacter, storiesOf } from './cast.ts'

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

test('every Character has Stories, all tagged with their name', () => {
  for (const character of cast) {
    const stories = storiesOf(character)
    assert.ok(stories.length > 0, `No Chapter is tagged "${character.name}"`)
    for (const story of stories) assert.ok(story.tags.includes(character.name))
  }
})

test('every portrait file exists', () => {
  for (const { name, portrait } of cast) {
    assert.ok(existsSync(fileURLToPath(portrait)), name)
  }
})
