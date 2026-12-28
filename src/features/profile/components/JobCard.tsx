import { HoverCard, HoverCardContent } from '@ui-sdk/react/hover-card'

import type { JobSummary } from '../data/jobs'
import { useGlide } from '../hooks/use-glide'
import { jobCard } from '../lib/job-popups'
import { JobSummaryBody } from './JobSummaryBody'

/**
 * The card that every `JobTitle` opens on hover. Render it once. The first title takes a moment to
 * open it; while it is open, the next one gets it at once and the card glides over. It stays open
 * long enough for the pointer to cross from one title to another.
 *
 * It opens above the title, so it does not cover its own job or the ones still to read.
 */
export function JobCard() {
  const { ref, glide } = useGlide<HTMLDivElement>()

  return (
    <HoverCard controller={jobCard} delay={300} closeDelay={300} onPayloadChange={glide}>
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
