import type { Listening } from '#/lib/listening'
import { fetchListening } from '#/lib/spotify/player.server'
import { SpotifyError } from '#/lib/spotify/request.server'
import { getCredentials } from '#/lib/spotify/token.server'

const FRESH_FOR = 30_000

let cached: { listening: Listening | undefined; expiresAt: number } | undefined

/**
 * Shares one answer from Spotify between all visitors for 30 seconds. It lives in the memory of the
 * Worker, which busy times reuse and quiet times do not need.
 *
 * Never throws. Nothing is returned while the secrets are not set.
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

/** Visitors who arrive while Spotify is being asked get the previous answer instead of asking too. */
function keepForOthers(previous: Listening | undefined) {
  keep(previous, FRESH_FOR)
}

function getPause(error: unknown) {
  return error instanceof SpotifyError ? Math.max(FRESH_FOR, error.retryAfter) : FRESH_FOR
}
