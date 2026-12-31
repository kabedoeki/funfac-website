import sharp, { type ResizeOptions } from 'sharp'
import type { Plugin } from 'vite'
import type { Character } from '../../src/data/character.ts'
import { CAST_FOLDER, describe } from './cast.ts'
import { readCast } from './readCast.ts'

const ID = 'virtual:cast'
const RESOLVED_ID = `\0${ID}`

/** Gives the site the cast from content/cast, with its pictures shrunk. */
export function contentPlugin(): Plugin {
  let isBuild = false

  return {
    name: 'funfac-content',

    configResolved(config) {
      isBuild = config.command === 'build'
    },

    configureServer(server) {
      server.watcher.add(CAST_FOLDER)
      server.watcher.on('all', (_event, path) => {
        if (!path.startsWith(CAST_FOLDER)) return
        const module = server.moduleGraph.getModuleById(RESOLVED_ID)
        if (module) server.moduleGraph.invalidateModule(module)
        server.ws.send({ type: 'full-reload' })
      })
    },

    resolveId(id) {
      return id === ID ? RESOLVED_ID : undefined
    },

    async load(id) {
      if (id !== RESOLVED_ID) return

      const { cast, problems } = await readCast(CAST_FOLDER)
      const errors = problems.filter(({ severity }) => severity === 'error')
      if (errors.length > 0) {
        this.error(`Mistakes in the cast:\n${errors.map(describe).join('\n')}`)
      }

      /** Code for the address of a shrunk copy. */
      const publish = async (
        name: string,
        path: string,
        size: ResizeOptions,
      ) => {
        const source = await sharp(path)
          .rotate()
          .resize({ ...size, withoutEnlargement: true })
          .webp({ quality: 82 })
          .toBuffer()
        if (!isBuild) {
          return JSON.stringify(
            `data:image/webp;base64,${source.toString('base64')}`,
          )
        }
        const reference = this.emitFile({
          type: 'asset',
          name: `${name}.webp`,
          source,
        })
        return `import.meta.ROLLUP_FILE_URL_${reference}`
      }

      const toCode = async ({ thumbnail, portrait, ...rest }: Character) => {
        const pictures = await Promise.all([
          publish(`${rest.id}-thumbnail`, thumbnail, {
            width: 400,
            height: 400,
            fit: 'cover',
          }),
          portrait &&
            publish(`${rest.id}-portrait`, portrait, {
              width: 1500,
              height: 1500,
              fit: 'inside',
            }),
        ])
        return `{ ...${JSON.stringify(rest)}, thumbnail: ${pictures[0]}, portrait: ${pictures[1]} }`
      }

      const characters = await Promise.all(cast.map(toCode))
      return `export const cast = [${characters.join(',\n')}]`
    },
  }
}
