import { requestSpotify, SpotifyError } from '#/lib/spotify/request.server'

const TOKEN_URL = 'https://accounts.spotify.com/api/token'
const MINUTE = 60_000
const HOUR = 60 * MINUTE

export type Credentials = {
  clientId: string
  clientSecret: string
  refreshToken: string
}

let accessToken: { value: string; expiresAt: number } | undefined

/** The Worker's secrets, or nothing until all of them are set. */
export function getCredentials(): Credentials | undefined {
  const {
    SPOTIFY_CLIENT_ID: clientId,
    SPOTIFY_CLIENT_SECRET: clientSecret,
    SPOTIFY_REFRESH_TOKEN: refreshToken,
  } = process.env

  if (clientId && clientSecret && refreshToken) return { clientId, clientSecret, refreshToken }
}

/** Reuses the access token until a minute before it expires, which is an hour after it was made. */
export async function getAccessToken(credentials: Credentials) {
  if (accessToken && Date.now() < accessToken.expiresAt) return accessToken.value

  const { access_token, expires_in } = await requestAccessToken(credentials)
  accessToken = { value: access_token, expiresAt: Date.now() + expires_in * 1000 - MINUTE }
  return access_token
}

/** For when Spotify stops accepting the token early. */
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

/** Only new secrets help, so there is no point in asking again soon. */
function createRefusalError(status: number) {
  return new SpotifyError(
    'Spotify refused the stored credentials. Refresh tokens last 6 months: run scripts/spotify-login.ts for a new one.',
    { status, retryAfter: HOUR },
  )
}
