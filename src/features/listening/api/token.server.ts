import { requestSpotify, SpotifyError } from './request.server'

const TOKEN_URL = 'https://accounts.spotify.com/api/token'
const MINUTE = 60_000
const HOUR = 60 * MINUTE

export type Credentials = {
  clientId: string
  clientSecret: string
  refreshToken: string
}

let accessToken: { value: string; expiresAt: number } | undefined

/** Reads the Worker's secrets. Returns `undefined` until all of them are set. */
export function getCredentials(): Credentials | undefined {
  const {
    SPOTIFY_CLIENT_ID: clientId,
    SPOTIFY_CLIENT_SECRET: clientSecret,
    SPOTIFY_REFRESH_TOKEN: refreshToken,
  } = process.env

  if (clientId && clientSecret && refreshToken) return { clientId, clientSecret, refreshToken }
}

/** Gets an access token. Reuses the current one until a minute before it expires. */
export async function getAccessToken(credentials: Credentials) {
  if (accessToken && Date.now() < accessToken.expiresAt) return accessToken.value

  const { access_token, expires_in } = await requestAccessToken(credentials)
  accessToken = { value: access_token, expiresAt: Date.now() + expires_in * 1000 - MINUTE }
  return access_token
}

/** Makes the next request get a new token, for when Spotify rejects the current one early. */
export function forgetAccessToken() {
  accessToken = undefined
}

async function requestAccessToken({ clientId, clientSecret, refreshToken }: Credentials) {
  try {
    const response = await requestSpotify(TOKEN_URL, {
      method: 'POST',
      headers: { Authorization: `Basic ${btoa(`${clientId}:${clientSecret}`)}` },
      body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: refreshToken }),
    })
    return (await response.json()) as { access_token: string; expires_in: number }
  } catch (error) {
    throw isRefusal(error) ? createRefusalError(error.status) : error
  }
}

function isRefusal(error: unknown): error is SpotifyError {
  return error instanceof SpotifyError && (error.status === 400 || error.status === 401)
}

/**
 * Creates the error for refused credentials. It asks for an hour's pause, because only new secrets
 * help.
 */
function createRefusalError(status: number) {
  return new SpotifyError(
    'Spotify refused the stored credentials. Refresh tokens last 6 months: run scripts/spotify-login.ts for a new one.',
    { status, retryAfter: HOUR },
  )
}
