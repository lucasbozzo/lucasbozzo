import { HoverCard, HoverCardContent, HoverCardTrigger } from '@ui-sdk/react/hover-card'
import type { ReactNode } from 'react'

import { ExternalLink } from '#/components/ui/Link'
import { m } from '#/paraglide/messages'

import { links } from '../data/links'

/**
 * Links to Lucas's LinkedIn profile, and shows other ways to reach him on hover or keyboard focus.
 *
 * The card renders where it is used, which can be inside a paragraph, so it only holds elements
 * that HTML allows there.
 */
export function ContactCard({ children }: { children: ReactNode }) {
  return (
    <HoverCard delay={300}>
      <HoverCardTrigger
        href={links.linkedin}
        render={<ExternalLink href={links.linkedin}>{children}</ExternalLink>}
      />
      <HoverCardContent
        render={<span />}
        align="start"
        sideOffset={8}
        className="w-max max-w-60 origin-(--transform-origin) rounded-lg border border-line-strong bg-surface px-3 py-2 text-sm text-ink-muted shadow-lg transition-[opacity,scale] duration-150 ease-out data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-[opacity] motion-reduce:data-ending-style:scale-100 motion-reduce:data-starting-style:scale-100"
      >
        <a href={links.email} className="link-underline">
          {m.contact_email()}
        </a>{' '}
        {m.contact_find_me()} <ExternalLink href={links.linkedin}>LinkedIn</ExternalLink>,{' '}
        <ExternalLink href={links.instagram}>Instagram</ExternalLink> {m.contact_and()}{' '}
        <ExternalLink href={links.x}>X</ExternalLink>.
      </HoverCardContent>
    </HoverCard>
  )
}
