import { Select } from '#/components/ui/Select'
import { m } from '#/paraglide/messages'
import { getLocale, locales, setLocale, type Locale } from '#/paraglide/runtime'

/**
 * Each language's name in that language, so visitors find theirs whatever the page's language is.
 */
const localeNames: Record<Locale, string> = {
  'en-GB': 'English',
  'es-PA': 'Español',
}

/** Lets visitors choose a language, which loads the same page at that language's URL. */
export function LocaleSelect() {
  return (
    <Select
      label={m.language_label()}
      options={locales.map((value) => ({ value, label: localeNames[value], lang: value }))}
      value={getLocale()}
      onChange={(locale) => void setLocale(locale)}
    />
  )
}
