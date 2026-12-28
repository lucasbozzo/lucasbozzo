import { createFileRoute } from '@tanstack/react-router'

import { getLocale } from '#/paraglide/runtime'
import { getLocalizedUrl } from '#/utils/site'

import { getHomeMarkdown } from './-home/home-markdown'

/**
 * The Markdown copy of the home page. Its canonical link tells search engines to list the page
 * itself.
 */
export const Route = createFileRoute('/index.md')({
  server: {
    handlers: {
      GET: () =>
        new Response(getHomeMarkdown(), {
          headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            Link: `<${getLocalizedUrl('/', getLocale())}>; rel="canonical"`,
          },
        }),
    },
  },
})
