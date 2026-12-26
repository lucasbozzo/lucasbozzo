import geistMonoLatin from '@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2?url'
import { createFileRoute } from '@tanstack/react-router'

import { Bio } from '#/components/Bio'
import { Courses } from '#/components/Courses'
import { Goals } from '#/components/Goals'
import { NowListening } from '#/components/NowListening'
import { Socials } from '#/components/Socials'
import { WorkExperience } from '#/components/WorkExperience'
import { WorldClock } from '#/components/WorldClock'
import { getHomeLinks, getHomeMeta } from '#/lib/home-metadata'
import { loadListening } from '#/lib/listening'
import { getProfilePageData } from '#/lib/structured-data'
import { m } from '#/paraglide/messages'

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
          { city: m.city_panama(), countryCode: 'PA', timeZone: 'America/Panama' },
          { city: m.city_london(), countryCode: 'GB', timeZone: 'Europe/London' },
          { city: m.city_valencia(), countryCode: 'ES', timeZone: 'Europe/Madrid' },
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
