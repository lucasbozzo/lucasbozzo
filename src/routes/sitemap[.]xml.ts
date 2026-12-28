import { createFileRoute } from '@tanstack/react-router'

import { locales } from '#/paraglide/runtime'
import { getLocalizedUrl } from '#/utils/site'

/**
 * Writes a sitemap of the home page in each language. The pages themselves link to their
 * translations.
 */
function getSitemap() {
  const entries = locales.map((locale) => `  <url><loc>${getLocalizedUrl('/', locale)}</loc></url>`)

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>
`
}

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: () =>
        new Response(getSitemap(), {
          headers: { 'Content-Type': 'application/xml; charset=utf-8' },
        }),
    },
  },
})
