import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
  createPopoverController,
} from '@ui-sdk/react/popover'

import type { Job, JobSummary } from '../data/jobs'
import { useGlide } from '../hooks/use-glide'

const jobDetails = createPopoverController<JobSummary>()

/**
 * A job's title. Opens the card about the job when hovered, pressed or used from the keyboard. A job
 * without a summary has no card, so its title is plain text.
 *
 * It is a span with a button's role: a real button does not wrap with the text around it. The space
 * above and below it reacts too, for a target of 29px, or 45px for fingers.
 */
export function JobTitle({ job }: { job: Job }) {
  if (!job.summary) return <span className="text-ink">{job.role()}</span>

  return (
    <PopoverTrigger
      controller={jobDetails}
      payload={job.summary}
      render={<span />}
      className="relative cursor-pointer card-underline text-ink before:absolute before:inset-x-0 before:-inset-y-1.5 pointer-coarse:before:-inset-y-3.5"
    >
      {job.role()}
    </PopoverTrigger>
  )
}

/**
 * The card that every `JobTitle` opens. Render it once. The first title takes a moment to open it;
 * while it is open, the next one gets it at once and the card glides over. It stays open long enough
 * for the pointer to cross from one title to another.
 *
 * Pressing a title never closes it: the card is already there when the pointer reaches a new title,
 * so the press would close it instead of keeping it open. Escape or a press elsewhere does.
 *
 * It opens above the title, so it does not cover its own job or the ones still to read.
 */
export function JobDetails() {
  const { ref, glide } = useGlide<HTMLDivElement>()

  return (
    <Popover
      controller={jobDetails}
      openOnHover
      delay={300}
      closeDelay={300}
      onOpenChange={(open, details) => {
        if (!open && details.reason === 'trigger-press') details.cancel()
      }}
      onPayloadChange={glide}
    >
      <PopoverContent<JobSummary>
        ref={ref}
        side="top"
        align="start"
        sideOffset={6}
        className="w-72 popup-motion space-y-3 rounded-lg border border-line-strong bg-surface p-4 text-sm text-ink-muted shadow-lg outline-none"
      >
        {({ payload }) =>
          payload && (
            <>
              <PopoverTitle className="font-medium">{payload.headline()}</PopoverTitle>
              <ul className="list-disc space-y-1 pl-4 text-pretty marker:text-ink-faint">
                {payload.points.map((point) => (
                  <li key={point()}>{point()}</li>
                ))}
              </ul>
              <p className="-mx-4 border-t border-line px-4 pt-3 text-xs">
                {payload.tools.join(' · ')}
              </p>
            </>
          )
        }
      </PopoverContent>
    </Popover>
  )
}
