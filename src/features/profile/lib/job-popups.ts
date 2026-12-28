import { createDrawerController } from '@ui-sdk/react/drawer'
import { createHoverCardController } from '@ui-sdk/react/hover-card'

import type { JobSummary } from '../data/jobs'

/** Connects every job title to the one card, for pointers that hover. */
export const jobCard = createHoverCardController<JobSummary>()

/** Connects every job title to the one sheet, for touch screens. */
export const jobSheet = createDrawerController<JobSummary>()
