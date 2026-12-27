import { m } from '#/paraglide/messages'

import { jobs } from '../data/jobs'

/** Jobs are listed newest first. */
export const [currentJob] = jobs

/** The first paragraph of the bio, as plain text. */
export function getIntroduction() {
  return `${m.bio_greeting()} Lucas, ${m.bio_role()} ${currentJob.company}. ${m.bio_craft()}`
}
