import type { ReactNode } from 'react'

import { ScrollArea } from '#/components/ui/ScrollArea'

import { Footer } from './Footer'
import { useInitialFocus } from './use-initial-focus'

/**
 * Shows what every page has around its content: the scroll area, the halo, the column of text, the
 * header and the footer.
 *
 * With a mouse, the page scrolls inside the scroll area. On touch screens and on paper the area has
 * no height of its own, so the window scrolls and phones can still fold their address bar away.
 */
export function PageLayout({ children }: { children: ReactNode }) {
  const scrollerRef = useInitialFocus<HTMLDivElement>()

  return (
    <ScrollArea
      ref={scrollerRef}
      tabIndex={-1}
      data-scroll-restoration-id="page"
      className="not-print:pointer-fine:h-dvh"
    >
      <div className="halo">
        <div className="mx-auto box-content flex min-h-dvh max-w-page flex-col px-8">
          <header className="pt-8">
            <h1 className="font-medium">Lucas Bozzo</h1>
          </header>
          <main>{children}</main>
          <Footer />
        </div>
      </div>
    </ScrollArea>
  )
}
