/**
 * Returns the abbreviation in use at that moment, such as `CET` or `CEST`, or an offset if there is
 * none. It is the one in the place's own English, whatever the visitor's language: Intl only
 * abbreviates a zone for regions that use it, and mostly in English.
 */
export function getTimeZoneCode(timeZone: string, countryCode: string, now: number) {
  const parts = new Intl.DateTimeFormat(`en-${countryCode}`, {
    timeZone,
    timeZoneName: 'short',
  }).formatToParts(now)
  const code = parts.find((part) => part.type === 'timeZoneName')?.value

  return normalizeCode(code ?? timeZone)
}

/** Names GMT as browsers do. The Workers runtime writes it as an offset. */
function normalizeCode(code: string) {
  return code === 'GMT+0' ? 'GMT' : code
}
