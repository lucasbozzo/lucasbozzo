export type Course = {
  title: string
  provider: string
  href: string
}

/** Courses in progress. Their titles stay in the language they are taught in. */
export const courses: Course[] = [
  {
    title: 'Practical Prompt Engineering',
    provider: 'Master.dev',
    href: 'https://master.dev/courses/prompt-engineering/',
  },
]
