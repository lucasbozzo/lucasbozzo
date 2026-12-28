import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerTitle,
} from '@ui-sdk/react/drawer'

import { m } from '#/paraglide/messages'

import type { JobSummary } from '../data/jobs'
import { jobSheet } from '../lib/job-popups'
import { JobSummaryBody } from './JobSummaryBody'

/**
 * Shows the summary of the job whose `JobTitle` was tapped on a touch screen. Render it once for
 * all titles. A swipe down or a tap outside closes it, and so does a button for screen readers,
 * which can do neither easily.
 */
export function JobSheet() {
  return (
    <Drawer controller={jobSheet}>
      <DrawerBackdrop className="bg-backdrop" />
      <DrawerContent<JobSummary> className="mx-auto w-full max-w-page space-y-3 rounded-t-2xl border-t border-line-strong bg-surface p-4 pb-8 text-sm text-ink-muted shadow-sheet outline-none">
        {({ payload }) =>
          payload && (
            <>
              <div aria-hidden className="mx-auto h-1 w-9 rounded-full bg-line-strong" />
              <DrawerTitle className="text-base font-medium">{payload.headline()}</DrawerTitle>
              <JobSummaryBody {...payload} />
              <DrawerClose className="sr-only">{m.close()}</DrawerClose>
            </>
          )
        }
      </DrawerContent>
    </Drawer>
  )
}
