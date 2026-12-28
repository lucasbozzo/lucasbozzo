import type { Plugin } from 'vite'

/**
 * Adds the portless URL to the list Vite prints when the dev server starts. Prints nothing extra
 * without portless, as with `PORTLESS=0 pnpm dev`.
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
