import type { JobSummary } from '../data/jobs'

/**
 * Shows what follows the headline of a job's summary. Its line spans a container with a padding of
 * 4.
 */
export function JobSummaryBody({ points, tools }: JobSummary) {
  return (
    <>
      <ul className="list-disc space-y-1 pl-4 text-pretty marker:text-ink-faint">
        {points.map((point) => (
          <li key={point()}>{point()}</li>
        ))}
      </ul>
      <p className="-mx-4 border-t border-line px-4 pt-3 text-xs">{tools.join(' · ')}</p>
    </>
  )
}
