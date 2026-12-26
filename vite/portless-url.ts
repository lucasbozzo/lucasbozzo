import type { Plugin } from 'vite'

/**
 * Adds the portless URL to the list Vite prints when the dev server starts.
 * `portless run` passes it to the process as PORTLESS_URL; without it
 * (e.g. `PORTLESS=0 pnpm dev`) the output is left as is.
 */
export function portlessUrl(): Plugin {
  return {
    name: 'portless-url',
    apply: 'serve',
    configureServer(server) {
      const url = process.env.PORTLESS_URL
      if (!url) return

      const printUrls = server.printUrls.bind(server)
      server.printUrls = () => {
        server.config.logger.info(`  ➜  Portless: ${url}`)
        printUrls()
      }
    },
  }
}
