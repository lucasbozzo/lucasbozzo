import { links } from '#/data/links'
import { currentJob, getIntroduction } from '#/lib/introduction'
import { SITE_NAME, getFileUrl, getLocalizedUrl } from '#/lib/site'
import { getLocale } from '#/paraglide/runtime'

/**
 * Describes the page and its owner to search engines, as schema.org JSON-LD.
 * @see https://developers.google.com/search/docs/appearance/structured-data/profile-page
 */
export function getProfilePageData() {
  const locale = getLocale()

  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: getLocalizedUrl('/', locale),
    inLanguage: locale,
    mainEntity: {
      '@type': 'Person',
      '@id': getFileUrl('/#person'),
      name: SITE_NAME,
      url: getFileUrl('/'),
      description: getIntroduction(),
      jobTitle: currentJob.role(),
      worksFor: { '@type': 'Organization', name: currentJob.company },
      sameAs: [links.linkedin, links.instagram, links.x],
    },
  }
}
