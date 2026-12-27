/**
 * The abbreviation in use at that moment, such as `CET` or `CEST`, or an offset if there is none.
 * Uses the place's own English locale, not the visitor's: Intl only abbreviates a zone for
 * regions that use it, and mostly in English.
 */
export function getTimeZoneCode(timeZone: string, countryCode: string, now: number) {
  const parts = new Intl.DateTimeFormat(`en-${countryCode}`, {
    timeZone,
    timeZoneName: 'short',
  }).formatToParts(now)
  const code = parts.find((part) => part.type === 'timeZoneName')?.value

  return normalizeCode(code ?? timeZone)
}

/** The Workers runtime writes GMT as an offset, unlike browsers. */
function normalizeCode(code: string) {
  return code === 'GMT+0' ? 'GMT' : code
}
