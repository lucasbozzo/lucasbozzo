import { createLink } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import type { ComponentProps } from 'react'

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

/**
 * The word joiner (U+2060) attaches the arrow to the last word, so it never wraps to a line alone.
 * The view box crops the icon's empty edges, so the underline and focus outline end at the arrow.
 */
function ExternalArrow() {
  return (
    <span className="whitespace-nowrap">
      {'\u2060'}
      <ArrowUpRight
        aria-hidden
        viewBox="6 6 12 12"
        className="ml-[0.25em] inline size-[0.5em] align-[0.125em]"
      />
    </span>
  )
}
