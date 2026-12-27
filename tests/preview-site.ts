import { preview } from 'vite'

/** Serves the production build, which must exist already, on a free port. */
export async function previewSite() {
  const server = await preview({ preview: { port: 0, open: false } })
  const origin = server.resolvedUrls?.local[0]
  if (!origin) throw new Error('The preview server has no local URL.')

  return { origin, close: () => server.close() }
}
