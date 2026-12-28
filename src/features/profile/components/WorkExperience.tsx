import { ExternalLink } from '#/components/ui/Link'
import { Section } from '#/components/ui/Section'
import { m } from '#/paraglide/messages'
import { getYear } from '#/utils/month'

import { jobs, type Job } from '../data/jobs'
import { JobCard } from './JobCard'
import { JobSheet } from './JobSheet'
import { JobTitle } from './JobTitle'

export function WorkExperience() {
  return (
    <Section title={m.work_title()}>
      <ul className="-my-3">
        {jobs.map((job) => (
          <JobItem key={`${job.company}-${job.start}`} job={job} />
        ))}
      </ul>
      <JobCard />
      <JobSheet />
    </Section>
  )
}

/**
 * The years sit in a column of their own, or above the job when the screen is too narrow. On hover
 * the quiet details, when and where, come forward. The role and company already stand out, so they
 * keep their color.
 */
function JobItem({ job }: { job: Job }) {
  const { company, companyUrl, place, start, end } = job

  return (
    <li className="group grid items-baseline gap-x-4 py-3 sm:grid-cols-[6.5rem_1fr]">
      <p className="text-xs tabular-nums transition-colors duration-150 ease-standard group-hover:text-on-accent group-has-data-open:text-on-accent">
        <time dateTime={start}>{getYear(start)}</time> –{' '}
        {end ? <time dateTime={end}>{getYear(end)}</time> : m.work_present()}
      </p>
      <div>
        <h3 className="text-ink-muted">
          <JobTitle job={job} /> {m.work_at()}{' '}
          {companyUrl ? <ExternalLink href={companyUrl}>{company}</ExternalLink> : company}
        </h3>
        <p className="mt-0.5 text-sm transition-colors duration-150 ease-standard group-hover:text-ink group-has-data-open:text-ink">
          {place()}
        </p>
      </div>
    </li>
  )
}
