import { ExternalLink } from '#/components/ui/Link'
import { Section } from '#/components/ui/Section'
import { m } from '#/paraglide/messages'

import { courses } from '../data/courses'

export function Courses() {
  return (
    <Section title={m.courses_title()}>
      <ul className="space-y-2">
        {courses.map(({ title, provider, href }) => (
          <li key={href}>
            <ExternalLink href={href}>{title}</ExternalLink>, {provider}
          </li>
        ))}
      </ul>
    </Section>
  )
}
