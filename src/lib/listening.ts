import { createServerFn } from '@tanstack/react-start'

import { readListening } from '#/lib/spotify/cache.server'

export type Listening = {
  title: string
  /** The artists of a song, or the name of a podcast. */
  by: string
  url: string
  /** False for the last song played. */
  isPlaying: boolean
}

const getListening = createServerFn({ method: 'GET' }).handler(() => readListening())

/** What Lucas is listening to on Spotify. Nothing if that is unknown or the request fails. */
export function loadListening() {
  return getListening().catch(() => undefined)
}
