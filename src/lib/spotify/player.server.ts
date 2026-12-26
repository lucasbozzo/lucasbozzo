import type { Listening } from '#/lib/listening'
import { requestSpotify, SpotifyError } from '#/lib/spotify/request.server'
import { type Credentials, forgetAccessToken, getAccessToken } from '#/lib/spotify/token.server'

const PLAYER_URL = 'https://api.spotify.com/v1/me/player'

type SpotifyLinks = { spotify?: string }

type Track = {
  type: 'track'
  name: string
  artists: { name: string }[]
  /** Empty for files from the listener's own computer. */
  external_urls?: SpotifyLinks
}

type Episode = {
  type: 'episode'
  name: string
  show: { name: string }
  external_urls?: SpotifyLinks
}

type Playback = {
  is_playing: boolean
  /** Missing during adverts. */
  item: Track | Episode | null
  device?: { is_private_session?: boolean }
}

type History = { items: { track: Track }[] }

/** What is playing now, or else the last song that Spotify has on record. */
export async function fetchListening(credentials: Credentials): Promise<Listening | undefined> {
  return (await fetchPlaying(credentials)) ?? (await fetchLastPlayed(credentials))
}

/** Nothing when playback is paused, or private and so nobody else's business. */
async function fetchPlaying(credentials: Credentials) {
  const playback = await readPlayer<Playback>('?additional_types=episode', credentials)
  if (!playback?.is_playing || playback.device?.is_private_session) return

  return describe(playback.item, true)
}

/** Spotify keeps songs here, not podcasts. */
async function fetchLastPlayed(credentials: Credentials) {
  const history = await readPlayer<History>('/recently-played?limit=1', credentials)
  return describe(history?.items[0]?.track, false)
}

/** Spotify requires a link next to its titles, so anything without one is left out. */
function describe(
  item: Track | Episode | null | undefined,
  isPlaying: boolean,
): Listening | undefined {
  const url = item?.external_urls?.spotify
  if (!item || !url) return

  return { title: item.name, by: getAuthor(item), url, isPlaying }
}

function getAuthor(item: Track | Episode) {
  return item.type === 'episode'
    ? item.show.name
    : item.artists.map((artist) => artist.name).join(', ')
}

/** Spotify answers 204, without a body, when no device is active. */
async function readPlayer<Body>(path: string, credentials: Credentials) {
  const response = await requestPlayer(path, credentials)
  return response.status === 204 ? undefined : ((await response.json()) as Body)
}

/** Tries once more with a new access token if Spotify rejects the current one. */
async function requestPlayer(path: string, credentials: Credentials) {
  const accessToken = await getAccessToken(credentials)
  try {
    return await sendToPlayer(path, accessToken)
  } catch (error) {
    if (!(error instanceof SpotifyError) || error.status !== 401) throw error
    forgetAccessToken()
    return sendToPlayer(path, await getAccessToken(credentials))
  }
}

function sendToPlayer(path: string, accessToken: string) {
  return requestSpotify(PLAYER_URL + path, { headers: { Authorization: `Bearer ${accessToken}` } })
}
