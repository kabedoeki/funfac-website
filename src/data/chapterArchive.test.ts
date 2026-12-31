import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import {
  chapterPath,
  chaptersTagged,
  findChapter,
  firstChapter,
  latestChapter,
  type Chapter,
} from './chapterArchive.ts'

// Walks the archive the way a reader does, using only its interface.
function readThrough(): Chapter[] {
  const read: Chapter[] = []
  let current: Chapter | undefined = firstChapter
  while (current) {
    assert.ok(!read.includes(current), `Chapter id ${current.id} is repeated`)
    read.push(current)
    current = findChapter(current.id)?.next
  }
  return read
}

test('reading from the first Chapter ends at the latest', () => {
  assert.equal(readThrough().at(-1), latestChapter)
})

test('previous undoes next, and the ends have no neighbour', () => {
  const read = readThrough()
  read.forEach((chapter, index) => {
    const found = findChapter(chapter.id)
    assert.equal(found?.chapter, chapter)
    assert.equal(found?.previous, read[index - 1])
    assert.equal(found?.next, read[index + 1])
  })
})

test('an unknown or missing id finds nothing', () => {
  assert.equal(findChapter('no-such-chapter'), undefined)
  assert.equal(findChapter(undefined), undefined)
})

test('chaptersTagged returns exactly the tagged Chapters, most recent first', () => {
  const newestFirst = readThrough().reverse()
  for (const tag of new Set(newestFirst.flatMap((chapter) => chapter.tags))) {
    assert.deepEqual(
      chaptersTagged(tag),
      newestFirst.filter((chapter) => chapter.tags.includes(tag)),
    )
  }
  assert.deepEqual(chaptersTagged('no-such-tag'), [])
})

test('every Chapter has pages, unique page ids and its own path', () => {
  const read = readThrough()
  for (const { title, pages } of read) assert.ok(pages.length > 0, title)
  const pageIds = read.flatMap(({ pages }) => pages.map((page) => page.id))
  assert.equal(new Set(pageIds).size, pageIds.length)
  assert.equal(new Set(read.map(chapterPath)).size, read.length)
})

test('every cover file exists', () => {
  for (const { title, cover } of readThrough()) {
    if (cover) assert.ok(existsSync(fileURLToPath(cover)), title)
  }
})
