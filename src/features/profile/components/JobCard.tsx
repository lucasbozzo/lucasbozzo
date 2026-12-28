import { HoverCard, HoverCardContent } from '@ui-sdk/react/hover-card'

import type { JobSummary } from '../data/jobs'
import { useGlide } from '../hooks/use-glide'
import { jobCard } from '../lib/job-popups'
import { JobSummaryBody } from './JobSummaryBody'

const OPEN_DELAY = 300

/** Long enough for the pointer to cross from one title to another. */
const CLOSE_DELAY = 300

/**
 * Shows the summary of the job whose `JobTitle` has hover or keyboard focus. Render it once for all
 * titles: while it is open, it glides from one to the next.
 *
 * It opens above the title, so it does not cover its own job or the ones still to read.
 */
export function JobCard() {
  const { ref, glide } = useGlide<HTMLDivElement>()

  return (
    <HoverCard
      controller={jobCard}
      delay={OPEN_DELAY}
      closeDelay={CLOSE_DELAY}
      onPayloadChange={glide}
    >
      <HoverCardContent<JobSummary>
        ref={ref}
        side="top"
        align="start"
        sideOffset={6}
        className="w-72 popup-motion space-y-3 rounded-lg border border-line-strong bg-surface p-4 text-sm text-ink-muted shadow-lg outline-none"
      >
        {({ payload }) =>
          payload && (
            <>
              <p className="font-medium text-balance text-ink">{payload.headline()}</p>
              <JobSummaryBody {...payload} />
            </>
          )
        }
      </HoverCardContent>
    </HoverCard>
  )
}
