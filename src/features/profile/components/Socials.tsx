import { ExternalLink } from '#/components/ui/Link'
import { Section } from '#/components/ui/Section'
import { m } from '#/paraglide/messages'

import { links } from '../data/links'

const socials = [
  { name: 'LinkedIn', href: links.linkedin },
  { name: 'Instagram', href: links.instagram },
  { name: 'X', href: links.x },
]

export function Socials() {
  return (
    <Section title={m.socials_title()}>
      <ul className="space-y-2">
        {socials.map(({ name, href }) => (
          <li key={href}>
            <ExternalLink href={href}>{name}</ExternalLink>
          </li>
        ))}
      </ul>
    </Section>
  )
}
