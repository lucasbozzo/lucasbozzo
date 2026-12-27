import { Section } from '#/components/ui/Section'
import { m } from '#/paraglide/messages'
import { getYear } from '#/utils/month'

import { jobs } from '../data/jobs'

export function WorkExperience() {
  return (
    <Section title={m.work_title()}>
      <ul className="-my-1.5">
        {jobs.map(({ role, company, start, end }) => (
          <li
            key={`${company}-${start}`}
            className="group flex items-baseline justify-between gap-4 py-1.5"
          >
            <span className="transition-colors duration-150 ease-standard group-hover:text-ink">
              <span className="text-ink transition-colors duration-150 ease-standard group-hover:text-on-accent">
                {role()}
              </span>
              , {company}
            </span>
            <span className="text-sm whitespace-nowrap tabular-nums transition-colors duration-150 ease-standard group-hover:text-on-accent">
              {getYear(start)}–{end ? getYear(end) : m.work_present()}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
