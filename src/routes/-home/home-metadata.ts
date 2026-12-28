import { currentJob, getIntroduction } from '#/features/profile/utils/introduction'
import { baseLocale, getLocale, locales, type Locale } from '#/paraglide/runtime'
import { SITE_NAME, getFileUrl, getLocalizedUrl } from '#/utils/site'

const socialImage = {
  path: '/social.png',
  width: '1200',
  height: '630',
}

/** Writes a language tag as Open Graph does, with an underscore. */
function toOpenGraphLocale(locale: Locale) {
  return locale.replace('-', '_')
}

/** Returns the title and description, for search results and for previews of shared links. */
export function getHomeMeta() {
  const locale = getLocale()
  const role = currentJob.role()
  const title = `${SITE_NAME} – ${role}`
  const description = getIntroduction()

  return [
    { title },
    { name: 'description', content: description },
    { property: 'og:type', content: 'profile' },
    { property: 'og:site_name', content: SITE_NAME },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:url', content: getLocalizedUrl('/', locale) },
    { property: 'og:locale', content: toOpenGraphLocale(locale) },
    ...locales
      .filter((other) => other !== locale)
      .map((other) => ({ property: 'og:locale:alternate', content: toOpenGraphLocale(other) })),
    { property: 'og:image', content: getFileUrl(socialImage.path) },
    { property: 'og:image:width', content: socialImage.width },
    { property: 'og:image:height', content: socialImage.height },
    { property: 'og:image:alt', content: `${SITE_NAME}, ${role}` },
    { name: 'twitter:card', content: 'summary_large_image' },
  ]
}

/** Returns the page's own URL, its other languages, and its versions for AI agents. */
export function getHomeLinks() {
  const locale = getLocale()

  return [
    { rel: 'canonical', href: getLocalizedUrl('/', locale) },
    ...locales.map((hrefLang) => ({
      rel: 'alternate',
      hrefLang,
      href: getLocalizedUrl('/', hrefLang),
    })),
    { rel: 'alternate', hrefLang: 'x-default', href: getLocalizedUrl('/', baseLocale) },
    { rel: 'alternate', type: 'text/markdown', href: getLocalizedUrl('/index.md', locale) },
    { rel: 'describedby', type: 'text/plain', href: getFileUrl('/llms.txt') },
  ]
}
