import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, relative } from 'node:path'
import type { TestContext } from 'node:test'
import sharp from 'sharp'
import type { FileProblem } from '../content/files.ts'

/** Files by folder, then by name. */
export type Folders = Record<string, Record<string, string | Buffer>>

export function makePicture(width: number, height: number): Promise<Buffer> {
  return sharp({
    create: { width, height, channels: 3, background: '#93c9ca' },
  })
    .png()
    .toBuffer()
}

/** Makes the folders in a temporary place that is gone after the test. */
export async function makeFolders(t: TestContext, folders: Folders) {
  const root = await mkdtemp(join(tmpdir(), 'content-'))
  t.after(() => rm(root, { recursive: true }))
  for (const [folder, files] of Object.entries(folders)) {
    await mkdir(join(root, folder), { recursive: true })
    for (const [name, content] of Object.entries(files)) {
      await writeFile(join(root, folder, name), content)
    }
  }
  /** Problems as "severity path:line message". */
  const list = (problems: readonly FileProblem[]) =>
    problems.map(
      ({ severity, path, line, message }) =>
        `${severity} ${relative(root, path).replaceAll('\\', '/')}${line ? `:${line}` : ''} ${message}`,
    )
  return { root, list }
}
