import { baseLocale, localizeUrl, type Locale } from '#/paraglide/runtime'

export const SITE_NAME = 'Lucas Bozzo'

/** The production origin. Every absolute URL for search engines and robots is built from it. */
const SITE_ORIGIN = 'https://lucasbozzo.com'

/**
 * Returns the absolute URL of a path in one language, such as `/es/index.md` for `/index.md` in
 * Spanish.
 */
export function getLocalizedUrl(path: string, locale: Locale) {
  return localizeUrl(new URL(path, SITE_ORIGIN), { locale }).href
}

/** Returns the absolute URL of a file that is the same in every language. */
export function getFileUrl(path: string) {
  return getLocalizedUrl(path, baseLocale)
}
