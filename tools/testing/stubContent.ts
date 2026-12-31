/**
 * Vite makes the virtual modules from the content folder. Tests get these
 * examples instead: import this file first, then load the module to test with
 * `await import()`.
 */
import { registerHooks } from 'node:module'

const EXAMPLES: Record<string, string> = {
  'virtual:cast': `
    const blank = { title: '', thumbnail: '', facts: [], links: [], bio: [] }
    export const cast = [
      { ...blank, id: 'dr-morphine', name: 'Dr. Morphine' },
      { ...blank, id: 'nobody', name: 'Nobody' },
    ]`,
  'virtual:chapters': `
    const blank = { date: '', description: '', status: 'Complete', pages: [] }
    export const chapters = [
      { ...blank, id: '1', title: 'One', tags: ['Comic'] },
      { ...blank, id: '2', title: 'Two', tags: ['Comic', 'Dr. Morphine'] },
      { ...blank, id: '4', title: 'Four', tags: ['Dr. Morphine'] },
    ]`,
}

registerHooks({
  resolve: (specifier, context, next) =>
    specifier in EXAMPLES
      ? {
          url: `data:text/javascript,${encodeURIComponent(EXAMPLES[specifier])}`,
          shortCircuit: true,
        }
      : next(specifier, context),
})
