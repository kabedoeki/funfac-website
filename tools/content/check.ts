/** `npm run check-content`: tells what is wrong or unfinished in content/. */
import { appendFileSync } from 'node:fs'
import { relative } from 'node:path'
import { allTags } from '../../src/data/chapterArchive.ts'
import { CAST_FOLDER, describe } from './cast.ts'
import { readCast } from './readCast.ts'

const { cast, problems } = await readCast(CAST_FOLDER, allTags())
const errors = problems.filter(({ severity }) => severity === 'error')
const notes = problems.filter(({ severity }) => severity === 'note')

const lines = [
  ...errors.map((problem) => `ERROR  ${describe(problem)}`),
  ...notes.map((problem) => `note   ${describe(problem)}`),
  errors.length > 0
    ? `${errors.length} to fix. The live site stays as it is until then.`
    : `The cast is fine: ${cast.length} in total.`,
]
console.log(lines.join('\n'))

if (process.env.GITHUB_ACTIONS) {
  for (const { severity, path, line, message } of problems) {
    const command = severity === 'error' ? 'error' : 'notice'
    const file = escape(relative(process.cwd(), path), true)
    console.log(
      `::${command} file=${file}${line ? `,line=${line}` : ''}::${escape(message)}`,
    )
  }
}
if (process.env.GITHUB_STEP_SUMMARY) {
  appendFileSync(
    process.env.GITHUB_STEP_SUMMARY,
    `### Content check\n\n\`\`\`\n${lines.join('\n')}\n\`\`\`\n`,
  )
}

process.exitCode = errors.length > 0 ? 1 : 0

/** GitHub's rules for text in a workflow command. */
function escape(text: string, inProperty = false): string {
  const escaped = text
    .replaceAll('%', '%25')
    .replaceAll('\r', '%0D')
    .replaceAll('\n', '%0A')
  return inProperty
    ? escaped.replaceAll(':', '%3A').replaceAll(',', '%2C')
    : escaped
}
