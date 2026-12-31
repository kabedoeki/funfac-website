import { readdir } from 'node:fs/promises'
import { join, parse } from 'node:path'
import sharp from 'sharp'
import type { Problem } from './labelledText.ts'

export interface FileProblem extends Problem {
  /** Path of the file or folder it is about. */
  path: string
}

const IMAGE_TYPES = ['.png', '.jpg', '.jpeg', '.webp']

export function isUsableImage(file: string): boolean {
  return IMAGE_TYPES.includes(parse(file).ext.toLowerCase())
}

/** Names of the folders to read. Those starting with _ or . are skipped. */
export async function listFolders(
  root: string,
  kind: string,
  problems: FileProblem[],
): Promise<string[]> {
  const items = await readdir(root, { withFileTypes: true })
  const visible = items
    .filter(({ name }) => !/^[_.]/.test(name))
    .sort((a, b) => a.name.localeCompare(b.name))
  for (const item of visible) {
    if (item.isDirectory()) continue
    problems.push({
      severity: 'note',
      path: join(root, item.name),
      message: `Not used: it isn't in a ${kind}'s folder.`,
    })
  }
  return visible.filter((item) => item.isDirectory()).map(({ name }) => name)
}

/** Lowercase letters, numbers and hyphens, as close to the name as possible. */
export function toFolderName(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

/** The size as shown, or undefined after reporting what is wrong. */
export async function measurePicture(
  path: string,
  problems: FileProblem[],
): Promise<{ width: number; height: number } | undefined> {
  if (!isUsableImage(path)) {
    problems.push({
      severity: 'error',
      path,
      message: 'Pictures must be PNG, JPG or WebP.',
    })
    return undefined
  }
  try {
    // Reads all of it, because a cut-off file can still have a good start.
    const { info } = await sharp(path)
      .rotate()
      .raw()
      .toBuffer({ resolveWithObject: true })
    return { width: info.width, height: info.height }
  } catch {
    problems.push({
      severity: 'error',
      path,
      message: "This file can't be read as a picture. Export it again.",
    })
    return undefined
  }
}

/** Notes a picture that is small, or far from the shape it is shown in. */
export function reviewPicture(
  path: string,
  size: { width: number; height: number },
  wanted: { width: number; height: number; shape: string },
  problems: FileProblem[],
): void {
  const ratio = size.width / size.height / (wanted.width / wanted.height)
  if (ratio > 1.25 || ratio < 0.8) {
    problems.push({
      severity: 'note',
      path,
      message: `This picture should be ${wanted.shape}. Only its middle is shown.`,
    })
  }
  if (size.width < wanted.width || size.height < wanted.height) {
    problems.push({
      severity: 'note',
      path,
      message: `May look blurry: it is ${size.width}x${size.height}, and at least ${wanted.width}x${wanted.height} is best.`,
    })
  }
}
