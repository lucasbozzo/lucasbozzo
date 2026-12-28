import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'

import { findElements, findStructuredData } from './html.ts'
import { previewSite } from './preview-site.ts'

/**
 * The production origin. Written out rather than imported from the site, so a wrong domain or path
 * there is noticed.
 */
const SITE_ORIGIN = 'https://lucasbozzo.com'

const pages = [
  { path: '/', lang: 'en-GB' },
  { path: '/es/', lang: 'es-PA' },
]

const alternates = {
  'en-GB': `${SITE_ORIGIN}/`,
  'es-PA': `${SITE_ORIGIN}/es/`,
  'x-default': `${SITE_ORIGIN}/`,
}

let site: Awaited<ReturnType<typeof previewSite>>

before(async () => {
  site = await previewSite()
})

after(() => site.close())

/** Fetches a path, or a production URL, from the build under test. */
function fetchFromSite(url: string) {
  const { origin, pathname } = new URL(url, SITE_ORIGIN)
  assert.equal(origin, SITE_ORIGIN, `${url} is on another domain`)
  return fetch(new URL(pathname, site.origin), { redirect: 'manual' })
}

async function fetchText(url: string) {
  const response = await fetchFromSite(url)
  assert.equal(response.status, 200, `${url} should load`)
  return response.text()
}

for (const { path, lang } of pages) {
  const url = `${SITE_ORIGIN}${path}`

  test(`${path} has its language, title, description and main content`, async () => {
    const html = await fetchText(path)
    const descriptions = findElements(html, 'meta').filter(({ name }) => name === 'description')

    assert.equal(findElements(html, 'html')[0].lang, lang)
    assert.match(html, /<title>[^<]+<\/title>/)
    assert.equal(descriptions.length, 1)
    assert.ok(descriptions[0].content)
    assert.equal(findElements(html, 'main').length, 1)
  })

  test(`${path} links to itself and to every language`, async () => {
    const links = findElements(await fetchText(path), 'link')
    const canonicals = links.filter(({ rel }) => rel === 'canonical').map(({ href }) => href)
    const languages = links.filter(({ hreflang }) => hreflang)

    assert.deepEqual(canonicals, [url])
    assert.deepEqual(
      Object.fromEntries(languages.map(({ hreflang, href }) => [hreflang, href])),
      alternates,
    )
  })

  test(`${path} can be indexed`, async () => {
    const response = await fetchFromSite(path)
    const robots = findElements(await response.text(), 'meta').filter(
      ({ name }) => name === 'robots',
    )

    assert.equal(response.headers.get('x-robots-tag'), null)
    assert.deepEqual(robots, [])
  })

  test(`${path} describes Lucas as structured data`, async () => {
    const [profile, ...others] = findStructuredData(await fetchText(path))

    assert.deepEqual(others, [])
    assert.equal(profile['@context'], 'https://schema.org')
    assert.equal(profile['@type'], 'ProfilePage')
    assert.equal(profile.url, url)
    assert.equal(profile.mainEntity['@type'], 'Person')
    assert.equal(profile.mainEntity.name, 'Lucas Bozzo')
  })

  test(`${path} has a sharing image that loads`, async () => {
    const metas = findElements(await fetchText(path), 'meta')
    const image = metas.find(({ property }) => property === 'og:image')
    assert.ok(image)

    const response = await fetchFromSite(image.content)
    assert.equal(response.status, 200)
    assert.equal(response.headers.get('content-type'), 'image/png')
  })
}

test('robots.txt lets everyone in and names the sitemap', async () => {
  const lines = (await fetchText('/robots.txt')).split('\n').filter(Boolean)

  assert.deepEqual(lines, ['User-agent: *', 'Allow: /', `Sitemap: ${SITE_ORIGIN}/sitemap.xml`])
})

test('sitemap.xml lists every page', async () => {
  const sitemap = await fetchText('/sitemap.xml')
  const urls = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), ([, url]) => url)

  assert.deepEqual(
    urls,
    pages.map(({ path }) => `${SITE_ORIGIN}${path}`),
  )
})

test('llms.txt links to Markdown that loads', async () => {
  const text = await fetchText('/llms.txt')
  const urls = Array.from(text.matchAll(/\]\((.*?)\)/g), ([, url]) => url)

  assert.match(text, /^# Lucas Bozzo\n/)
  assert.equal(urls.length, pages.length)

  for (const url of urls) {
    const response = await fetchFromSite(url)
    assert.equal(response.status, 200, `${url} should load`)
    assert.match(response.headers.get('content-type') ?? '', /^text\/markdown/)
  }
})

test('a missing page answers 404', async () => {
  const response = await fetchFromSite('/missing')

  assert.equal(response.status, 404)
})

test('browsers keep built files for a year', async () => {
  const stylesheet = findElements(await fetchText('/'), 'link').find(
    ({ rel }) => rel === 'stylesheet',
  )
  assert.ok(stylesheet)

  const response = await fetchFromSite(stylesheet.href)
  assert.equal(response.headers.get('cache-control'), 'public, max-age=31536000, immutable')
})
