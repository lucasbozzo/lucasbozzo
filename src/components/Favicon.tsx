import { useIsPageVisible } from '#/lib/page-visibility'

/** Shows the accent colour while the visitor is viewing the tab. */
export function Favicon() {
  const isPageVisible = useIsPageVisible()

  return (
    <link
      rel="icon"
      type="image/svg+xml"
      href={isPageVisible ? '/favicon-active.svg' : '/favicon.svg'}
    />
  )
}
