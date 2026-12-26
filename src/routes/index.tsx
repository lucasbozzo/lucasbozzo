import geistMonoLatin from '@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2?url'
import { createFileRoute } from '@tanstack/react-router'

import { WorldClock } from '#/components/WorldClock'
import { m } from '#/paraglide/messages'

export const Route = createFileRoute('/')({
  head: () => ({
    links: [
      {
        rel: 'preload',
        as: 'font',
        type: 'font/woff2',
        href: geistMonoLatin,
        crossOrigin: 'anonymous',
      },
    ],
  }),
  component: Home,
})

function Home() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-medium">Lucas Bozzo</h1>
      <p className="mt-4">
        Edit <code>src/routes/index.tsx</code> to get started.
      </p>
      <div className="mt-8">
        <WorldClock
          places={[
            { city: m.city_panama(), countryCode: 'PA', timeZone: 'America/Panama' },
            { city: m.city_london(), countryCode: 'GB', timeZone: 'Europe/London' },
            { city: m.city_valencia(), countryCode: 'ES', timeZone: 'Europe/Madrid' },
          ]}
        />
      </div>
    </div>
  )
}
