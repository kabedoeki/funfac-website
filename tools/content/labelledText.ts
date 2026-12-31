import type { Paragraph } from '../../src/data/character.ts'

/** Something to tell the artist. Errors stop the update, notes do not. */
export interface Problem {
  severity: 'error' | 'note'
  message: string
  line?: number
}

export interface LabelledText {
  /** By label, spelled as in `labels`. Labels without a value are left out. */
  values: ReadonlyMap<string, { value: string; line: number }>
  body: readonly Paragraph[]
  problems: readonly Problem[]
}

/**
 * Reads `Label: value` lines, then a `---` line, then ordinary paragraphs.
 * Without a body, only the labelled lines are expected.
 */
export function readLabelledText(
  source: string,
  labels: readonly string[],
  { hasBody = true } = {},
): LabelledText {
  const lines = source.replace(/^\uFEFF/, '').split(/\r\n|\r|\n/)
  const divider = lines.findIndex((line) => /^\s*-{3,}\s*$/.test(line))
  const head = divider === -1 ? lines : lines.slice(0, divider)
  const body = divider === -1 ? [] : lines.slice(divider + 1)

  const values = new Map<string, { value: string; line: number }>()
  const firstSeen = new Map<string, number>()
  const problems: Problem[] = []

  for (const [index, text] of head.entries()) {
    const line = index + 1
    if (!text.trim()) continue

    const colon = text.indexOf(':')
    const typed = text.slice(0, colon).trim()
    const label = labels.find((known) => simplify(known) === simplify(typed))

    if (colon === -1 || !label) {
      problems.push({
        severity: 'error',
        line,
        message: explainUnknown(
          colon === -1 ? undefined : typed,
          labels,
          hasBody,
          divider,
        ),
      })
      // The rest is most likely the text, so one message is enough.
      if (divider === -1 && isSentence(colon === -1 ? text : typed)) break
      continue
    }

    const earlier = firstSeen.get(label)
    if (earlier !== undefined) {
      problems.push({
        severity: 'error',
        line,
        message: `"${label}" is already on line ${earlier}. Keep only one of them.`,
      })
      continue
    }
    firstSeen.set(label, line)

    const value = text.slice(colon + 1).trim()
    if (value) values.set(label, { value, line })
  }

  return { values, body: readParagraphs(body), problems }
}

function explainUnknown(
  typed: string | undefined,
  labels: readonly string[],
  hasBody: boolean,
  divider: number,
): string {
  if (typed === undefined || isSentence(typed)) {
    if (!hasBody) {
      return 'Every line must look like "Label: value". Keep a long text on one line.'
    }
    return divider === -1
      ? 'This looks like the text, but there is no line with only --- above it. Add one.'
      : 'Lines above the --- line must look like "Label: value". Text goes below it.'
  }
  const closest = labels.find(
    (label) => distance(simplify(label), simplify(typed)) <= 2,
  )
  return closest
    ? `"${typed}" is not a label. Did you mean "${closest}"?`
    : `"${typed}" is not a label. The labels are: ${labels.join(', ')}.`
}

function isSentence(text: string): boolean {
  return text.trim().split(/\s+/).length > 3
}

function simplify(label: string): string {
  return label.toLowerCase().replace(/\s+/g, ' ').trim()
}

/** How many letters to add, remove or change to turn one word into the other. */
function distance(a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, index) => index)
  for (let i = 1; i <= a.length; i++) {
    const next = [i]
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(
        row[j] + 1,
        next[j - 1] + 1,
        row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      )
    }
    row = next
  }
  return row[b.length]
}

/** Blank lines separate paragraphs. */
function readParagraphs(lines: readonly string[]): Paragraph[] {
  return lines
    .map((line) => line.trim())
    .join('\n')
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.replaceAll('\n', ' ').trim())
    .filter(Boolean)
    .map(readRuns)
}

function readRuns(text: string): Paragraph {
  return text
    .split(/(\*\*[^*]+\*\*|\*[^*]+\*)/)
    .filter(Boolean)
    .map((part) => {
      if (/^\*\*[^*]+\*\*$/.test(part)) {
        return { text: part.slice(2, -2), style: 'bold' as const }
      }
      if (/^\*[^*]+\*$/.test(part)) {
        return { text: part.slice(1, -1), style: 'italic' as const }
      }
      return { text: part }
    })
}
