import { createFileRoute } from '@tanstack/react-router'

import { getIntroduction } from '#/features/profile/utils/introduction'
import { SITE_NAME, getLocalizedUrl } from '#/utils/site'

/** @see https://llmstxt.org */
function getLlmsText() {
  return `# ${SITE_NAME}

> ${getIntroduction()}

## Pages

- [Home](${getLocalizedUrl('/index.md', 'en-GB')}): Bio, work experience and social profiles, in English
- [Inicio](${getLocalizedUrl('/index.md', 'es-PA')}): The same page, in Spanish
`
}

export const Route = createFileRoute('/llms.txt')({
  server: {
    handlers: {
      GET: () =>
        new Response(getLlmsText(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }),
    },
  },
})
