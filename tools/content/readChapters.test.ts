import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import { makeFolders, makePicture, type Folders } from '../testing/folders.ts'
import { readContent } from './content.ts'
import { readChapters } from './readChapters.ts'

const page = await makePicture(640, 900)
const thumbnail = await makePicture(360, 360)
const portrait = await makePicture(320, 1120)
const complete = { 'chapter.md': 'Title: Karaoke', '01.png': page }

async function read(t: TestContext, folders: Folders) {
  const { root, list } = await makeFolders(t, folders)
  const { chapters, problems } = await readChapters(root)
  return { chapters, problems: list(problems) }
}

function assertOnly(problems: readonly string[], expected: RegExp) {
  assert.equal(problems.length, 1, problems.join('\n'))
  assert.match(problems[0], expected)
}

test('reads a complete Chapter', async (t) => {
  const { chapters, problems } = await read(t, {
    '02-karaoke': {
      'chapter.md':
        'Title: Karaoke, (A x B)\nDate: May 1 2026\nStatus: complete\nTags: Dr. Morphine, Comic,, Comic\nDescription: One: two.',
      'cover.webp': await makePicture(930, 392),
      '01.png': page,
    },
  })
  assert.deepEqual(problems, [])
  const [{ cover, pages, ...chapter }] = chapters
  assert.match(cover ?? '', /cover\.webp$/)
  assert.equal(pages.length, 1)
  assert.match(pages[0].src, /01\.png$/)
  assert.deepEqual([pages[0].width, pages[0].height], [640, 900])
  assert.deepEqual(chapter, {
    id: '2',
    title: 'Karaoke, (A x B)',
    date: 'May 1 2026',
    description: 'One: two.',
    status: 'Complete',
    tags: ['Dr. Morphine', 'Comic'],
  })
})

test('numbers decide the order of Chapters and pages', async (t) => {
  const { chapters } = await read(t, {
    '10-late': complete,
    '9-early': {
      'chapter.md': 'Title: Early',
      '10.png': page,
      '2.png': page,
      '1.png': page,
    },
  })
  assert.deepEqual(chapters.map(({ id }) => id), ['9', '10'])
  assert.deepEqual(
    chapters[0].pages.map(({ src }) => src.split(/[\\/]/).at(-1)),
    ['1.png', '2.png', '10.png'],
  )
})

test('a title is enough', async (t) => {
  const { chapters, problems } = await read(t, {
    '1': { 'chapter.md': 'Title: Soon' },
  })
  assert.equal(chapters[0].status, 'In Progress')
  assertOnly(problems, /^note 1\/chapter\.md Shows a placeholder/)
})

test('explains mistakes', async (t) => {
  const withText = (text: string) => ({ ...complete, 'chapter.md': text })
  const cases: [folders: Folders, expected: RegExp][] = [
    [{ Karaoke: complete }, /^error Karaoke Folder names must start with .*"12-karaoke"/],
    [{ 'Ch 3 Movie Night': complete }, /^error Ch 3 Movie Night .*"3-movie-night"/],
    [{ '2-a': complete, '02-b': complete }, /^error 2-a Chapter 2 is already in the folder "02-b"/],
    [{ '1': { '01.png': page } }, /^error 1 There is no chapter\.md/],
    [{ '1': withText('Title:') }, /^error 1\/chapter\.md The "Title:" line/],
    [{ '1': withText('Title: A\nStatus: Done') }, /^error 1\/chapter\.md:2 .*In Progress or Complete/],
    [{ '1': withText('Title: A\nTag: Comic') }, /^error 1\/chapter\.md:2 .*mean "Tags"/],
    [{ '1': withText('Title: A\nDescription: One\nand then some more text') }, /^error 1\/chapter\.md:3 .*on one line/],
    [{ '1': { ...complete, '01.jpg': page } }, /^error 1 Keep only one of these: 01\.jpg, 01\.png/],
    [{ '1': { ...complete, '02.gif': page } }, /^error 1\/02\.gif Pictures must be/],
    [{ '1': { ...complete, '02.png': 'no picture' } }, /^error 1\/02\.png .*can't be read/],
    [{ _template: complete }, /^error {2}The site needs at least one Chapter/],
  ]
  for (const [folders, expected] of cases) {
    assertOnly((await read(t, folders)).problems, expected)
  }
})

test('notes what is not used or could be better', async (t) => {
  const cases: [files: Folders[string], expected: RegExp][] = [
    [{ 'notes.txt': 'x' }, /^note 1\/notes\.txt Not used/],
    [{ '02.png': await makePicture(300, 400) }, /^note 1\/02\.png May look blurry/],
    [{ 'cover.png': await makePicture(500, 500) }, /^note 1\/cover\.png .*should be wide/],
    [{ 'chapter.md': 'Title: A\n---\nStory.' }, /^note 1\/chapter\.md Text below/],
  ]
  for (const [files, expected] of cases) {
    assertOnly((await read(t, { '1': { ...complete, ...files } })).problems, expected)
  }
})

test('compares Tags with the names of Characters', async (t) => {
  const { root, list } = await makeFolders(t, {
    'chapters/1': {
      ...complete,
      'chapter.md': 'Title: A\nTags: Dr Morphine, Silk',
    },
    ...Object.fromEntries(
      ['Dr. Morphine', 'Silk', 'Jack'].map((name, index) => [
        `cast/c${index}`,
        {
          'bio.md': `Name: ${name}\n---\nText.`,
          'thumbnail.png': thumbnail,
          'portrait.png': portrait,
        },
      ]),
    ),
  })
  const { problems } = await readContent(root)
  assert.deepEqual(list(problems), [
    'note chapters The Tag "Dr Morphine" should be written "Dr. Morphine", like the character\'s name.',
    'note cast/c2 No Chapter has the Tag "Jack", so the page lists no Chapters.',
  ])
})
