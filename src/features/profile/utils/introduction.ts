import { m } from '#/paraglide/messages'

import { jobs } from '../data/jobs'

/** The newest job in the list. */
export const [currentJob] = jobs

/** Returns the first paragraph of the bio, as plain text. */
export function getIntroduction() {
  return `${m.bio_greeting()} Lucas, ${m.bio_role()} ${currentJob.company}. ${m.bio_craft()}`
}
