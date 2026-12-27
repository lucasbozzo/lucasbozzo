import { m } from '#/paraglide/messages'
import type { Month } from '#/utils/month'

export type Job = {
  role: () => string
  company: string
  /** The company's website. Leave it out when it has none. */
  companyUrl?: string
  place: () => string
  start: Month
  /** The last month worked. Leave it out for a current job. */
  end?: Month
  /** Achievements for the CV. */
  highlights: (() => string)[]
}

const landytech = { company: 'Landytech', companyUrl: 'https://www.landytech.com' }

/** Newest first. */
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
    highlights: [m.job_copa_documents, m.job_copa_etl, m.job_copa_payroll, m.job_copa_hcm],
  },
  {
    role: m.job_atesis_role,
    company: 'Atesis',
    place: m.city_panama,
    start: '2014-08',
    end: '2016-08',
    highlights: [
      m.job_atesis_deployment,
      m.job_atesis_screens,
      m.job_atesis_ux,
      m.job_atesis_consultancy,
    ],
  },
]
