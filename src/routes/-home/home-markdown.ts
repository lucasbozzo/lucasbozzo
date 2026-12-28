import { courses, type Course } from '#/features/courses/data/courses'
import { goals, type Goal } from '#/features/goals/data/goals'
import { jobs, type Job } from '#/features/profile/data/jobs'
import { links } from '#/features/profile/data/links'
import { getIntroduction } from '#/features/profile/utils/introduction'
import { m } from '#/paraglide/messages'
import { getYear } from '#/utils/month'
import { SITE_NAME } from '#/utils/site'

function toJobItem({ role, company, start, end }: Job) {
  return `- ${role()}, ${company} (${getYear(start)}–${end ? getYear(end) : m.work_present()})`
}

function toCourseItem({ title, provider, href }: Course) {
  return `- [${title}](${href}), ${provider}`
}

function toGoalItem({ name, detail }: Goal) {
  return `- **${name()}.** ${detail()}`
}

/**
 * Writes the home page as Markdown, in the current language. Leaves out what is live, such as the
 * clocks, and the details of each job.
 */
export function getHomeMarkdown() {
  return `# ${SITE_NAME}

${getIntroduction()}

${m.bio_places()}

## ${m.goals_title()}

${goals.map(toGoalItem).join('\n')}

## ${m.work_title()}

${jobs.map(toJobItem).join('\n')}

## ${m.courses_title()}

${courses.map(toCourseItem).join('\n')}

## ${m.socials_title()}

- [LinkedIn](${links.linkedin})
- [Instagram](${links.instagram})
- [X](${links.x})
`
}
