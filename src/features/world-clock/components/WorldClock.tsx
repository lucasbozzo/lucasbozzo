import { useHydrated } from '@tanstack/react-router'

import { m } from '#/paraglide/messages'
import { getLocale } from '#/paraglide/runtime'

import { useCurrentSecond } from '../hooks/use-current-second'
import { getTimeZoneCode } from '../utils/time-zone'

export type Place = {
  city: string
  /** ISO 3166 code, such as `PA`. The country name is shown in the visitor's language. */
  countryCode: string
  /** IANA name, such as `America/Panama`. */
  timeZone: string
}

/**
 * Lists places with their current time.
 *
 * React keeps the server's outdated text while hydrating, so the list's `key` changes right after
 * to replace it.
 */
export function WorldClock({ places }: { places: readonly Place[] }) {
  const now = useCurrentSecond()
  const isHydrated = useHydrated()

  return (
    <ul
      key={isHydrated ? 'browser' : 'server'}
      aria-label={m.world_clock_label()}
      className="grid w-fit grid-cols-[auto_auto_auto] text-xs"
    >
      {places.map((place) => (
        <PlaceRow key={`${place.city}-${place.countryCode}`} place={place} now={now} />
      ))}
    </ul>
  )
}

function PlaceRow({ place, now }: { place: Place; now: number }) {
  const { city, countryCode, timeZone } = place
  const locale = getLocale()
  const countryNames = new Intl.DisplayNames(locale, { type: 'region' })
  const timeFormat = new Intl.DateTimeFormat(locale, { timeStyle: 'medium', timeZone })

  return (
    <li className="group col-span-3 grid grid-cols-subgrid py-0.5">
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
