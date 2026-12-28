import { m } from '#/paraglide/messages'
import type { Month } from '#/utils/month'

/** What a visitor sees about a job after hovering, focusing or tapping its title. */
export type JobSummary = {
  /** The job in one line. */
  headline: () => string
  points: (() => string)[]
  /** Names that are the same in every language. */
  tools: string[]
}

export type Job = {
  role: () => string
  company: string
  /** The company's website. Leave it out when it has none. */
  companyUrl?: string
  place: () => string
  start: Month
  /** The last month worked. Leave it out for a current job. */
  end?: Month
  /** Details that open from the title. Leave it out and the title is plain text. */
  summary?: JobSummary
  /** Achievements for the CV. */
  highlights: (() => string)[]
}

const landytech = { company: 'Landytech', companyUrl: 'https://www.landytech.com' }

/** All jobs, newest first. */
export const jobs: Job[] = [
  {
    role: m.job_landytech_staff_role,
    ...landytech,
    place: m.city_valencia,
    start: '2025-08',
    highlights: [],
  },
  {
    role: m.job_landytech_senior_role,
    ...landytech,
    place: m.city_london,
    start: '2023-08',
    end: '2025-08',
    highlights: [],
  },
  {
    role: m.job_landytech_frontend_role,
    ...landytech,
    place: m.city_london,
    start: '2021-07',
    end: '2023-08',
    summary: {
      headline: m.job_landytech_frontend_card_summary,
      points: [
        m.job_landytech_frontend_card_patterns,
        m.job_landytech_frontend_card_tests,
        m.job_landytech_frontend_card_shared,
      ],
      tools: ['Nx', 'CI/CD', 'ISO 27001'],
    },
    highlights: [
      m.job_landytech_frontend_architecture,
      m.job_landytech_frontend_coverage,
      m.job_landytech_frontend_security,
      m.job_landytech_frontend_pipeline,
      m.job_landytech_frontend_components,
    ],
  },
  {
    role: m.job_clariti_role,
    company: 'ClariTI',
    place: m.place_remote,
    start: '2018-01',
    end: '2019-12',
    summary: {
      headline: m.job_clariti_card_summary,
      points: [
        m.job_clariti_card_offline,
        m.job_clariti_card_requests,
        m.job_clariti_card_buildings,
      ],
      tools: ['React', 'React Native', 'Lumen', 'MySQL', 'AWS'],
    },
    highlights: [
      m.job_clariti_api,
      m.job_clariti_integrations,
      m.job_clariti_web,
      m.job_clariti_mobile,
      m.job_clariti_risk,
    ],
  },
  {
    role: m.job_copa_role,
    company: 'Copa Airlines',
    companyUrl: 'https://www.copaair.com',
    place: m.city_panama,
    start: '2017-04',
    end: '2019-08',
    summary: {
      headline: m.job_copa_card_summary,
      points: [m.job_copa_card_template, m.job_copa_card_processes, m.job_copa_card_guides],
      tools: ['SQL Server', 'SSIS', 'Oracle HCM Cloud'],
    },
    highlights: [m.job_copa_documents, m.job_copa_etl, m.job_copa_payroll, m.job_copa_hcm],
  },
  {
    role: m.job_atesis_role,
    company: 'Atesis',
    place: m.city_panama,
    start: '2014-08',
    end: '2016-08',
    summary: {
      headline: m.job_atesis_card_summary,
      points: [m.job_atesis_card_cards, m.job_atesis_card_design, m.job_atesis_card_advice],
      tools: ['ASP.NET', 'SQL Server'],
    },
    highlights: [
      m.job_atesis_deployment,
      m.job_atesis_screens,
      m.job_atesis_ux,
      m.job_atesis_consultancy,
    ],
  },
]
