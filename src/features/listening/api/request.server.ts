const TIMEOUT = 2000

/** An unsuccessful answer from Spotify. */
export class SpotifyError extends Error {
  readonly status: number
  /** Time to leave Spotify alone, in milliseconds. */
  readonly retryAfter: number

  constructor(message: string, { status, retryAfter }: { status: number; retryAfter: number }) {
    super(message)
    this.name = 'SpotifyError'
    this.status = status
    this.retryAfter = retryAfter
  }
}

/**
 * Sends a request that gives up quickly.
 * @throws A `SpotifyError` when the answer is unsuccessful.
 */
export async function requestSpotify(url: string, init: RequestInit) {
  const response = await fetch(url, { ...init, signal: AbortSignal.timeout(TIMEOUT) })
  if (response.ok) return response

  throw new SpotifyError(`Spotify answered ${response.status} to ${new URL(url).pathname}`, {
    status: response.status,
    retryAfter: Number(response.headers.get('Retry-After') ?? 0) * 1000,
  })
}
