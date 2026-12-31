import assert from 'node:assert/strict'
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, relative } from 'node:path'
import { test, type TestContext } from 'node:test'
import sharp from 'sharp'
import { readCast } from './readCast.ts'

type Files = Record<string, string | Buffer>

const picture = (width: number, height: number) =>
  sharp({ create: { width, height, channels: 3, background: '#93c9ca' } })
    .png()
    .toBuffer()
const thumbnail = await picture(360, 360)
const portrait = await picture(320, 1120)

const complete: Files = {
  'bio.md': 'Name: Silk\n---\nA vampire.',
  'thumbnail.png': thumbnail,
  'portrait.png': portrait,
}

/** Reads the folders and lists the problems as "severity path:line message". */
async function read(
  t: TestContext,
  folders: Record<string, Files>,
  tags?: ReadonlySet<string>,
) {
  const root = await mkdtemp(join(tmpdir(), 'cast-'))
  t.after(() => rm(root, { recursive: true }))
  for (const [folder, files] of Object.entries(folders)) {
    await mkdir(join(root, folder))
    for (const [name, content] of Object.entries(files)) {
      await writeFile(join(root, folder, name), content)
    }
  }
  const { cast, problems } = await readCast(root, tags)
  return {
    cast,
    problems: problems.map(
      ({ severity, path, line, message }) =>
        `${severity} ${relative(root, path).replaceAll('\\', '/')}${line ? `:${line}` : ''} ${message}`,
    ),
  }
}

/** The problems of one Character with this bio.md. */
async function problemsOf(t: TestContext, bio: string) {
  return (await read(t, { silk: { ...complete, 'bio.md': bio } })).problems
}

function assertOnly(problems: readonly string[], expected: RegExp) {
  assert.equal(problems.length, 1, problems.join('\n'))
  assert.match(problems[0], expected)
}

test('reads a complete Character', async (t) => {
  const { cast, problems } = await read(t, {
    silk: {
      ...complete,
      'bio.md': [
        '\uFEFFname:  Silk ',
        "Age: ? (Young): it's a guess",
        'Height:',
        'Danger Level: dire (Extreme Risk)',
        'Toyhouse: https://toyhou.se/1.silk',
        'Artist: Vmod',
        '',
        '---',
        'One of the **most feared**',
        'vampires.',
        '',
        '',
        'Likes *tea*: a lot.',
      ].join('\r\n'),
    },
  })
  assert.deepEqual(problems, [])
  const [{ thumbnail, portrait, ...silk }] = cast
  assert.match(thumbnail, /thumbnail\.png$/)
  assert.match(portrait ?? '', /portrait\.png$/)
  assert.deepEqual(silk, {
    id: 'silk',
    name: 'Silk',
    title: 'Silk',
    facts: [{ label: 'Age', value: "? (Young): it's a guess" }],
    danger: { level: 'Dire', note: '(Extreme Risk)' },
    links: [
      { label: 'Toyhou.se', url: 'https://toyhou.se/1.silk' },
      { label: 'Vmod', url: undefined },
    ],
    bio: [
      [
        { text: 'One of the ' },
        { text: 'most feared', style: 'bold' },
        { text: ' vampires.' },
      ],
      [{ text: 'Likes ' }, { text: 'tea', style: 'italic' }, { text: ': a lot.' }],
    ],
  })
})

test('a name and a thumbnail are enough', async (t) => {
  const { cast, problems } = await read(t, {
    jack: { 'bio.md': 'Name: Jack', 'thumbnail.png': thumbnail },
  })
  assert.equal(cast.length, 1)
  assertOnly(problems, /^note jack\/bio\.md Opens Coming Soon until there is a portrait and text/)
})

test('Order comes first, then the alphabet', async (t) => {
  const folder = (bio: string) => ({ ...complete, 'bio.md': `${bio}\n---\nText.` })
  const { cast } = await read(t, {
    a: folder('Name: Zed'),
    b: folder('Name: Ann'),
    c: folder('Name: Late\nOrder: 20'),
    d: folder('Name: Early\nOrder: 3'),
  })
  assert.deepEqual(cast.map(({ name }) => name), ['Early', 'Late', 'Ann', 'Zed'])
})

test('folders starting with _ are ignored', async (t) => {
  assert.deepEqual(await read(t, { _template: { 'bio.md': 'Nmae:' } }), {
    cast: [],
    problems: [],
  })
})

test('explains mistakes in bio.md', async (t) => {
  const cases: [bio: string, expected: RegExp][] = [
    ['Name: Silk\nSpecis: Vampire\n---\nText.', /^error silk\/bio\.md:2 .*mean "Species"/],
    ['Name: Silk\nHobby: Tea\n---\nText.', /^error silk\/bio\.md:2 .*labels are: Name/],
    ['Name: Silk\nAge: 1\nage: 2\n---\nText.', /^error silk\/bio\.md:3 .*already on line 2/],
    ['Name:\n---\nText.', /^error silk\/bio\.md The "Name:" line/],
    ['Name: Silk\nOrder: first\n---\nText.', /^error silk\/bio\.md:2 .*number/],
    ['Name: Silk\nDanger Level: High\n---\nText.', /^error silk\/bio\.md:2 .*Vigil, Rigid/],
    ['Name: Silk\nToyhouse: toyhou.se\n---\nText.', /^error silk\/bio\.md:2 .*https/],
    ['Name: Silk\nToyhouse: javascript:alert(1)\n---\nText.', /^error silk\/bio\.md:2 .*https/],
    ['Name: Silk\nShe is a very old vampire.\n---\nText.', /^error silk\/bio\.md:2 .*Label: value/],
  ]
  for (const [bio, expected] of cases) {
    assertOnly(await problemsOf(t, bio), expected)
  }
})

test('explains a forgotten --- line once', async (t) => {
  const problems = await problemsOf(
    t,
    'Name: Silk\n\nShe is a very old vampire.\n\nShe likes tea a lot.',
  )
  const errors = problems.filter((problem) => problem.startsWith('error'))
  assertOnly(errors, /^error silk\/bio\.md:3 .*no line with only ---/)
})

test('explains mistakes in files and folders', async (t) => {
  const without = (file: string) =>
    Object.fromEntries(
      Object.entries(complete).filter(([name]) => name !== file),
    )
  const noThumbnail = without('thumbnail.png')
  const noBio = without('bio.md')
  const cases: [folder: string, files: Files, expected: RegExp][] = [
    ['Dr. Silk', complete, /^error Dr\. Silk .*Rename it to "dr-silk"/],
    ['silk', noBio, /^error silk There is no bio\.md/],
    ['silk', noThumbnail, /^error silk There is no thumbnail/],
    ['silk', { ...complete, 'thumbnail.jpg': thumbnail }, /^error silk Keep only one/],
    ['silk', { ...noThumbnail, 'thumbnail.gif': thumbnail }, /^error silk\/thumbnail\.gif .*PNG, JPG or WebP/],
    ['silk', { ...complete, 'portrait.png': 'not a picture' }, /^error silk\/portrait\.png .*can't be read/],
    ['silk', { ...complete, 'portrait.png': portrait.subarray(0, 200) }, /^error silk\/portrait\.png .*can't be read/],
  ]
  for (const [folder, files, expected] of cases) {
    const { problems } = await read(t, { [folder]: files })
    assertOnly(
      problems.filter((problem) => problem.startsWith('error')),
      expected,
    )
  }
})

test('two Characters cannot share a name', async (t) => {
  const { problems } = await read(t, {
    silk: complete,
    silk2: { ...complete, 'bio.md': 'Name: SILK\n---\nText.' },
  })
  assertOnly(problems, /^error silk2\/bio\.md .*already used by the folder "silk"/)
})

test('notes what could be better', async (t) => {
  const cases: [files: Files, expected: RegExp][] = [
    [{ 'thumbnail.png': await picture(100, 100) }, /^note silk\/thumbnail\.png May look blurry: it is 100x100/],
    [{ 'thumbnail.png': await picture(800, 400) }, /^note silk\/thumbnail\.png .*should be square/],
    [{ 'sketch.png': thumbnail }, /^note silk\/sketch\.png Not used/],
  ]
  for (const [files, expected] of cases) {
    assertOnly((await read(t, { silk: { ...complete, ...files } })).problems, expected)
  }
  assertOnly(
    (await read(t, { silk: complete }, new Set(['Jack']))).problems,
    /^note silk\/bio\.md No Chapter has the Tag "Silk"/,
  )
})
