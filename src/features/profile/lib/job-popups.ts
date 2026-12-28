import { createDrawerController } from '@ui-sdk/react/drawer'
import { createHoverCardController } from '@ui-sdk/react/hover-card'

import type { JobSummary } from '../data/jobs'

/** The link between every job title and the one card, for pointers that hover. */
export const jobCard = createHoverCardController<JobSummary>()

/** The link between every job title and the one sheet, for touch screens. */
export const jobSheet = createDrawerController<JobSummary>()
