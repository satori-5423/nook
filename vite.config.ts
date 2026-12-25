import { execFile } from 'node:child_process'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { fileURLToPath, URL } from 'node:url'
import type { Plugin } from 'vite'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const AVATAR_URL =
  'https://gravatar.com/avatar/5d3af8122477230baba50442968cfdfb?s=240'

function fetchWithCurl(url: string): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    execFile(
      'curl',
      ['-fsSL', '--max-time', '15', url],
      { encoding: 'buffer', maxBuffer: 5 * 1024 * 1024 },
      (error, stdout) => {
        if (error) {
          reject(error)
          return
        }
        resolve(Buffer.from(stdout))
      },
    )
  })
}

function gravatarAvatar(): Plugin {
  let cached: Buffer | null = null

  async function loadAvatar(): Promise<Buffer> {
    if (cached) return cached

    const data = await fetchWithCurl(AVATAR_URL)

    if (
      data.length < 8 ||
      data[0] !== 0x89 ||
      data[1] !== 0x50 ||
      data[2] !== 0x4e ||
      data[3] !== 0x47
    ) {
      throw new Error('Gravatar returned a non-PNG response')
    }

    cached = data
    return cached
  }

  return {
    name: 'gravatar-avatar',

    configureServer(server) {
      server.middlewares.use(
        '/avatar.png',
        async (_req: IncomingMessage, res: ServerResponse, next: () => void) => {
          try {
            const data = await loadAvatar()
            res.setHeader('Content-Type', 'image/png')
            res.setHeader('Cache-Control', 'public, max-age=86400')
            res.end(data)
          } catch {
            next()
          }
        },
      )
    },

    async generateBundle() {
      try {
        const data = await loadAvatar()
        this.emitFile({
          type: 'asset',
          fileName: 'avatar.png',
          source: data,
        })
      } catch (error) {
        this.warn(`Avatar was not added to dist: ${String(error)}`)
      }
    },
  }
}

export default defineConfig({
  plugins: [vue(), gravatarAvatar()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
