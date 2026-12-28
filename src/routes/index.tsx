import geistMonoLatin from '@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2?url'
import { createFileRoute } from '@tanstack/react-router'

import { Courses } from '#/features/courses/components/Courses'
import { Goals } from '#/features/goals/components/Goals'
import { loadListening } from '#/features/listening/api/listening'
import { NowListening } from '#/features/listening/components/NowListening'
import { Bio } from '#/features/profile/components/Bio'
import { Socials } from '#/features/profile/components/Socials'
import { WorkExperience } from '#/features/profile/components/WorkExperience'
import { WorldClock } from '#/features/world-clock/components/WorldClock'
import { m } from '#/paraglide/messages'

import { getHomeLinks, getHomeMeta } from './-home/home-metadata'
import { getProfilePageData } from './-home/structured-data'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: getHomeMeta(),
    links: [
      ...getHomeLinks(),
      {
        rel: 'preload',
        as: 'font',
        type: 'font/woff2',
        href: geistMonoLatin,
        crossOrigin: 'anonymous',
      },
    ],
    scripts: [{ type: 'application/ld+json', children: JSON.stringify(getProfilePageData()) }],
  }),
  loader: () => ({ listening: loadListening() }),
  component: Home,
})

function Home() {
  return (
    <div className="space-y-14 pt-[11dvh] pb-16">
      <Bio />
      <WorldClock
        places={[
          {
            city: m.city_panama(),
            countryCode: 'PA',
            timeZone: 'America/Panama',
            coordinates: [8.98, -79.52],
          },
          {
            city: m.city_london(),
            countryCode: 'GB',
            timeZone: 'Europe/London',
            coordinates: [51.51, -0.13],
          },
          {
            city: m.city_valencia(),
            countryCode: 'ES',
            timeZone: 'Europe/Madrid',
            coordinates: [39.47, -0.38],
          },
        ]}
      />
      <NowListening listening={Route.useLoaderData().listening} />
      <Goals />
      <WorkExperience />
      <Courses />
      <Socials />
    </div>
  )
}
