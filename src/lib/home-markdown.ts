import { courses, type Course } from '#/data/courses'
import { goals, type Goal } from '#/data/goals'
import { jobs, type Job } from '#/data/jobs'
import { links } from '#/data/links'
import { getIntroduction } from '#/lib/introduction'
import { getYear } from '#/lib/month'
import { SITE_NAME } from '#/lib/site'
import { m } from '#/paraglide/messages'

function toJobItem({ role, company, start, end }: Job) {
  return `- ${role()}, ${company} (${getYear(start)}–${end ? getYear(end) : m.work_present()})`
}

function toCourseItem({ title, provider, href }: Course) {
  return `- [${title}](${href}), ${provider}`
}

function toGoalItem({ name, detail }: Goal) {
  return `- **${name()}.** ${detail()}`
}

/** The home page as Markdown, in the current language. Like the page, it leaves out the CV details. */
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
