import { useHydrated } from '@tanstack/react-router'
import {
  lazy,
  Suspense,
  type ComponentProps,
  type FunctionComponent,
  type PointerEvent,
} from 'react'

import { useHasHover } from '#/hooks/use-has-hover'
import { m } from '#/paraglide/messages'
import { getLocale } from '#/paraglide/runtime'

import { useCurrentSecond } from '../hooks/use-current-second'
import { useHydrationKey } from '../hooks/use-hydration-key'
import { usePointedPlace } from '../hooks/use-pointed-place'
import type { Coordinates } from '../lib/spinning-globe'
import { getTimeZoneCode } from '../utils/time-zone'

/** The globe is decoration, so if it does not load, the clock works without it. */
const Globe = lazy<FunctionComponent<ComponentProps<typeof import('./Globe').Globe>>>(() =>
  import('./Globe').then(
    ({ Globe }) => ({ default: Globe }),
    () => ({ default: () => null }),
  ),
)

export type Place = {
  city: string
  /** ISO 3166 code, such as `PA`. The country name is shown in the visitor's language. */
  countryCode: string
  /** IANA name, such as `America/Panama`. */
  timeZone: string
  /** Where the globe turns to. */
  coordinates: Coordinates
}

/** Lists places with their current time, and shows the one pointed at on a globe behind the list. */
export function WorldClock({ places }: { places: readonly Place[] }) {
  const now = useCurrentSecond()
  const hydrationKey = useHydrationKey()
  const pointed = usePointedPlace(places)
  const isHydrated = useHydrated()
  const hasHover = useHasHover()
  const canShowGlobe = isHydrated && hasHover

  return (
    <div className="relative">
      <ul
        key={hydrationKey}
        aria-label={m.world_clock_label()}
        onPointerLeave={pointed.leave}
        className="grid w-fit grid-cols-[auto_auto_auto] text-xs"
      >
        {places.map((place) => (
          <PlaceRow
            key={`${place.city}-${place.countryCode}`}
            place={place}
            now={now}
            onPointerEnter={(event) => pointed.pointAt(place, event)}
          />
        ))}
      </ul>
      {canShowGlobe && (
        <Suspense>
          <Globe place={pointed.place.coordinates} isVisible={pointed.isPointing} />
        </Suspense>
      )}
    </div>
  )
}

type PlaceRowProps = {
  place: Place
  now: number
  onPointerEnter: (event: PointerEvent) => void
}

function PlaceRow({ place, now, onPointerEnter }: PlaceRowProps) {
  const { city, countryCode, timeZone } = place
  const locale = getLocale()
  const countryNames = new Intl.DisplayNames(locale, { type: 'region' })
  const timeFormat = new Intl.DateTimeFormat(locale, { timeStyle: 'medium', timeZone })

  return (
    <li onPointerEnter={onPointerEnter} className="group col-span-3 grid grid-cols-subgrid py-0.5">
      <span className="pr-6 transition-colors duration-150 ease-standard group-hover:text-ink">
        {city}, {countryNames.of(countryCode)}
      </span>
      <time
        dateTime={new Date(now).toISOString()}
        suppressHydrationWarning
        className="pr-2 text-right font-mono whitespace-nowrap transition-colors duration-150 ease-standard group-hover:text-on-accent"
      >
        {timeFormat.format(now)}
      </time>
      <span
        suppressHydrationWarning
        className="font-mono transition-colors duration-150 ease-standard group-hover:text-ink"
      >
        {getTimeZoneCode(timeZone, countryCode, now)}
      </span>
    </li>
  )
}
