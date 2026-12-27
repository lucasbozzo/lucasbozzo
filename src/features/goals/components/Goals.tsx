import { Section } from '#/components/ui/Section'
import { m } from '#/paraglide/messages'

import { goals } from '../data/goals'

export function Goals() {
  return (
    <Section title={m.goals_title()}>
      <ul className="space-y-3">
        {goals.map(({ id, name, detail }) => (
          <li key={id}>
            <span className="text-ink">{name()}.</span> {detail()}
          </li>
        ))}
      </ul>
    </Section>
  )
}
