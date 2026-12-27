import { m } from '#/paraglide/messages'

export type Goal = {
  id: string
  name: () => string
  detail: () => string
}

export const goals: Goal[] = [
  { id: 'robotics', name: m.goal_robotics, detail: m.goal_robotics_detail },
  { id: 'body', name: m.goal_body, detail: m.goal_body_detail },
]
