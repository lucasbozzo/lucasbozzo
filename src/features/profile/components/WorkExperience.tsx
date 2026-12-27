import { ExternalLink } from '#/components/ui/Link'
import { Section } from '#/components/ui/Section'
import { m } from '#/paraglide/messages'
import { getYear } from '#/utils/month'

import { jobs, type Job } from '../data/jobs'

export function WorkExperience() {
  return (
    <Section title={m.work_title()}>
      <ul className="space-y-6">
        {jobs.map((job) => (
          <JobItem key={`${job.company}-${job.start}`} {...job} />
        ))}
      </ul>
    </Section>
  )
}

/** The years sit in a column of their own, or above the job when the screen is too narrow. */
function JobItem({ role, company, companyUrl, place, start, end }: Job) {
  return (
    <li className="grid items-baseline gap-x-4 sm:grid-cols-[6.5rem_1fr]">
      <p className="text-xs tabular-nums">
        <time dateTime={start}>{getYear(start)}</time> –{' '}
        {end ? <time dateTime={end}>{getYear(end)}</time> : m.work_present()}
      </p>
      <div>
        <h3 className="text-ink-muted">
          <span className="text-ink">{role()}</span> {m.work_at()}{' '}
          {companyUrl ? <ExternalLink href={companyUrl}>{company}</ExternalLink> : company}
        </h3>
        <p className="mt-0.5 text-sm">{place()}</p>
      </div>
    </li>
  )
}
