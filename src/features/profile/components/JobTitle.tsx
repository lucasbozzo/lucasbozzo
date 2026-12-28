import { DrawerTrigger } from '@ui-sdk/react/drawer'
import { HoverCardTrigger } from '@ui-sdk/react/hover-card'

import type { Job } from '../data/jobs'
import { useHasHover } from '../hooks/use-has-hover'
import { jobCard, jobSheet } from '../lib/job-popups'

/**
 * A job's title. It shows the job's summary in a card on hover or keyboard focus, where clicking does
 * nothing. Without hover, on touch screens, a tap opens a sheet instead. A job without a summary has
 * neither, so its title is plain text.
 *
 * The line sits on a span because a button is one box, and only its last line would get it. The space
 * above and below the text reacts too, for a target of 29px, or 45px for fingers.
 */
export function JobTitle({ job }: { job: Job }) {
  const hasHover = useHasHover()

  if (!job.summary) return <span className="text-ink">{job.role()}</span>

  if (!hasHover) {
    return (
      <DrawerTrigger
        controller={jobSheet}
        payload={job.summary}
        className="cursor-pointer text-left text-ink"
      >
        <span className="relative card-underline before:absolute before:inset-x-0 before:-inset-y-3.5">
          {job.role()}
        </span>
      </DrawerTrigger>
    )
  }

  return (
    <HoverCardTrigger
      controller={jobCard}
      payload={job.summary}
      className="cursor-default text-left text-ink"
      render={
        <button type="button">
          <span className="relative card-underline before:absolute before:inset-x-0 before:-inset-y-1.5">
            {job.role()}
          </span>
        </button>
      }
    />
  )
}
