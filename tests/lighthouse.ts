import { launch } from 'chrome-launcher'
import lighthouse from 'lighthouse'

import { previewSite } from './preview-site.ts'

const paths = ['/', '/es/']

/** The lowest scores that pass, out of 100. */
const requiredScores = { accessibility: 95, 'best-practices': 95, seo: 95 }

/**
 * The score below which speed gives a warning. It never fails: timings on shared machines vary too
 * much.
 */
const EXPECTED_PERFORMANCE = 90

async function getScores(url: string, port: number) {
  const result = await lighthouse(url, { port, logLevel: 'error' })
  if (!result || result.lhr.runtimeError) {
    throw new Error(result?.lhr.runtimeError?.message ?? `Lighthouse could not test ${url}`)
  }

  return Object.fromEntries(
    Object.entries(result.lhr.categories).map(([id, { score }]) => [
      id,
      Math.round((score ?? 0) * 100),
    ]),
  )
}

/**
 * Prints the scores, and makes the run fail when a required one is too low. GitHub shows lines that
 * start with `::error::` or `::warning::` on the run.
 */
function reportScores(path: string, scores: Record<string, number>) {
  console.log(path, scores)

  for (const [category, required] of Object.entries(requiredScores)) {
    if (scores[category] >= required) continue
    console.log(`::error::${path} scores ${scores[category]} for ${category}, below ${required}`)
    process.exitCode = 1
  }

  if (scores.performance < EXPECTED_PERFORMANCE) {
    console.log(`::warning::${path} scores ${scores.performance} for performance`)
  }
}

const site = await previewSite()
const chrome = await launch({ chromeFlags: ['--headless=new'] })

try {
  for (const path of paths) {
    reportScores(path, await getScores(new URL(path, site.origin).href, chrome.port))
  }
} finally {
  chrome.kill()
  await site.close()
}
