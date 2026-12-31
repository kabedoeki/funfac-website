import { relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { FileProblem } from './readCast.ts'

export const CAST_FOLDER = fileURLToPath(
  new URL('../../content/cast', import.meta.url),
)

export function describe({ path, line, message }: FileProblem): string {
  const place = relative(process.cwd(), path)
  return `${place}${line ? `, line ${line}` : ''}: ${message}`
}
