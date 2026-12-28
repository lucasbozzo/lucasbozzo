import { DrawerTrigger } from '@ui-sdk/react/drawer'
import { HoverCardTrigger } from '@ui-sdk/react/hover-card'
import type { ReactNode } from 'react'

import type { Job } from '../data/jobs'
import { useHasHover } from '../hooks/use-has-hover'
import { jobCard, jobSheet } from '../lib/job-popups'

/**
 * Shows a job's title, which opens the job's summary: in a card on hover or keyboard focus, or in a
 * sheet on tap where nothing hovers, as on touch screens. Without a summary it is plain text.
 *
 * The space above and below the text reacts too, for a target of 29px, or 45px for fingers.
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
        <UnderlinedText className="before:-inset-y-3.5">{job.role()}</UnderlinedText>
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
          <UnderlinedText className="before:-inset-y-1.5">{job.role()}</UnderlinedText>
        </button>
      }
    />
  )
}

/**
 * Underlines every line of a button's text. A button is one box, so its own underline would only
 * reach the last line.
 */
function UnderlinedText({ className, children }: { className: string; children: ReactNode }) {
  return (
    <span className={`relative card-underline before:absolute before:inset-x-0 ${className}`}>
      {children}
    </span>
  )
}
