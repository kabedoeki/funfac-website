import sharp, { type ResizeOptions } from 'sharp'
import type { Plugin } from 'vite'
import type { Chapter } from '../../src/data/chapter.ts'
import type { Character } from '../../src/data/character.ts'
import {
  CONTENT_FOLDER,
  describe,
  readContent,
  type Content,
} from './content.ts'

const MODULES = ['virtual:cast', 'virtual:chapters']

/** Where the development server offers the pictures. */
const DEV_FOLDER = '@content/'

const SIZES = {
  thumbnail: { width: 400, height: 400, fit: 'cover' },
  portrait: { width: 1500, height: 1500, fit: 'inside' },
  cover: { width: 1000, height: 1000, fit: 'inside' },
  // Twice the width it is shown in. WebP can't be higher than 16383.
  page: { width: 1280, height: 16000, fit: 'inside' },
} satisfies Record<string, ResizeOptions>

type Size = keyof typeof SIZES

/** Turns the path of a picture into code for the address of a small copy. */
type Publish = (path: string, name: string, size: Size) => Promise<string>

function shrink(path: string, size: Size): Promise<Buffer> {
  return sharp(path)
    .rotate()
    .resize({ ...SIZES[size], withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer()
}

/** Gives the site what is in the content folder, with its pictures shrunk. */
export function contentPlugin(): Plugin {
  let isBuild = false
  let base = '/'
  let content: Promise<Content> | undefined
  /** By address. Only used by the development server. */
  const offered = new Map<string, { path: string; size: Size }>()

  return {
    name: 'funfac-content',

    configResolved(config) {
      isBuild = config.command === 'build'
      base = config.base
    },

    buildStart() {
      content = undefined
    },

    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        const picture = offered.get(request.url ?? '')
        if (!picture) return next()
        try {
          const data = await shrink(picture.path, picture.size)
          response.setHeader('Content-Type', 'image/webp')
          response.setHeader('Cache-Control', 'no-store')
          response.end(data)
        } catch (error) {
          next(error)
        }
      })

      server.watcher.add(CONTENT_FOLDER)
      server.watcher.on('all', (_event, path) => {
        if (!path.startsWith(CONTENT_FOLDER)) return
        content = undefined
        for (const id of MODULES) {
          const module = server.moduleGraph.getModuleById(`\0${id}`)
          if (module) server.moduleGraph.invalidateModule(module)
        }
        server.ws.send({ type: 'full-reload' })
      })
    },

    resolveId(id) {
      return MODULES.includes(id) ? `\0${id}` : undefined
    },

    async load(id) {
      if (!MODULES.some((module) => id === `\0${module}`)) return

      content ??= readContent()
      const { cast, chapters, problems } = await content
      const errors = problems.filter(({ severity }) => severity === 'error')
      if (errors.length > 0) {
        this.error(
          `Mistakes in the content folder:\n${errors.map(describe).join('\n')}`,
        )
      }

      const publish: Publish = async (path, name, size) => {
        if (!isBuild) {
          const address = `${base}${DEV_FOLDER}${name}.webp`
          offered.set(address, { path, size })
          return JSON.stringify(address)
        }
        const reference = this.emitFile({
          type: 'asset',
          name: `${name}.webp`,
          source: await shrink(path, size),
        })
        return `import.meta.ROLLUP_FILE_URL_${reference}`
      }

      const [name, items] = id.endsWith('cast')
        ? ['cast', cast.map((character) => characterCode(character, publish))]
        : ['chapters', chapters.map((chapter) => chapterCode(chapter, publish))]
      return `export const ${name} = [${(await Promise.all(items)).join(',\n')}]`
    },
  }
}

async function characterCode(
  { thumbnail, portrait, ...rest }: Character,
  publish: Publish,
): Promise<string> {
  const [small, tall] = await Promise.all([
    publish(thumbnail, `${rest.id}-thumbnail`, 'thumbnail'),
    portrait && publish(portrait, `${rest.id}-portrait`, 'portrait'),
  ])
  return `{ ...${JSON.stringify(rest)}, thumbnail: ${small}, portrait: ${tall} }`
}

async function chapterCode(
  { pages, cover, ...rest }: Chapter,
  publish: Publish,
): Promise<string> {
  const prefix = `chapter-${rest.id}`
  const [wide, ...pageCodes] = await Promise.all([
    cover && publish(cover, `${prefix}-cover`, 'cover'),
    ...pages.map(async ({ src, width, height }, index) => {
      const address = await publish(
        src,
        `${prefix}-page-${index + 1}`,
        'page',
      )
      return `{ src: ${address}, width: ${width}, height: ${height} }`
    }),
  ])
  return `{ ...${JSON.stringify(rest)}, cover: ${wide}, pages: [${pageCodes.join(', ')}] }`
}
