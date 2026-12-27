import { createFileRoute } from '@tanstack/react-router'

import { getFileUrl } from '#/utils/site'

function getRobotsText() {
  return `User-agent: *
Allow: /

Sitemap: ${getFileUrl('/sitemap.xml')}
`
}

export const Route = createFileRoute('/robots.txt')({
  server: {
    handlers: {
      GET: () =>
        new Response(getRobotsText(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }),
    },
  },
})
