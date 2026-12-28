import type { Listening } from './listening'
import { fetchListening } from './player.server'
import { SpotifyError } from './request.server'
import { getCredentials } from './token.server'

const FRESH_FOR = 30_000

/** The last answer. It lives in the Worker's memory, so a new instance starts without it. */
let cached: { listening: Listening | undefined; expiresAt: number } | undefined

/**
 * Reads what Lucas is listening to. All visitors share one answer from Spotify for 30 seconds.
 *
 * Never throws: when Spotify fails, it returns the last answer as no longer playing. Resolves to
 * `undefined` while the secrets are not set.
 */
export async function readListening() {
  const credentials = getCredentials()
  if (!credentials) return
  if (cached && Date.now() < cached.expiresAt) return cached.listening

  const previous = cached?.listening
  if (cached) keepForOthers(previous)

  try {
    return keep(await fetchListening(credentials), FRESH_FOR)
  } catch (error) {
    console.error(error instanceof Error ? error.message : 'Spotify failed')
    return keep(previous && { ...previous, isPlaying: false }, getPause(error))
  }
}

function keep(listening: Listening | undefined, duration: number) {
  cached = { listening, expiresAt: Date.now() + duration }
  return listening
}

/** Gives the previous answer to visitors who arrive while Spotify is being asked. */
function keepForOthers(previous: Listening | undefined) {
  keep(previous, FRESH_FOR)
}

function getPause(error: unknown) {
  return error instanceof SpotifyError ? Math.max(FRESH_FOR, error.retryAfter) : FRESH_FOR
}
