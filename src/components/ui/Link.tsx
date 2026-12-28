import { createLink } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import type { ComponentProps } from 'react'

/** Keeps what follows it on the same line as the word before it. */
const WORD_JOINER = '\u2060'

/** The icon without its empty edges, so underlines and focus outlines end at the arrow. */
const ARROW_VIEW_BOX = '6 6 12 12'

/** Links to a page of this site. `to` only accepts existing routes. */
export const Link = createLink(Anchor)

/** Links to another site in a new tab, marked with an arrow. */
export function ExternalLink({
  children,
  ...props
}: Omit<ComponentProps<'a'>, 'href'> & { href: string }) {
  return (
    <Anchor target="_blank" rel="noreferrer" {...props}>
      {children}
      <ExternalArrow />
    </Anchor>
  )
}

function Anchor({ className = '', children, ...props }: ComponentProps<'a'>) {
  return (
    <a {...props} className={`link-underline ${className}`}>
      {children}
    </a>
  )
}

/** Shows an arrow that never wraps to a line without the word before it. */
function ExternalArrow() {
  return (
    <span className="whitespace-nowrap">
      {WORD_JOINER}
      <ArrowUpRight
        aria-hidden
        viewBox={ARROW_VIEW_BOX}
        className="ml-[0.25em] inline size-[0.5em] align-[0.125em]"
      />
    </span>
  )
}
