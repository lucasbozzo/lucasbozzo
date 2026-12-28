import { createServerFn } from '@tanstack/react-start'

import { readListening } from './cache.server'

export type Listening = {
  title: string
  /** The artists of a song, or the name of a podcast. */
  by: string
  url: string
  /** Whether it is playing now. If not, it was played last. */
  isPlaying: boolean
}

const getListening = createServerFn({ method: 'GET' }).handler(() => readListening())

/**
 * Loads what Lucas is listening to on Spotify. Resolves to `undefined` when that is unknown or the
 * request fails.
 */
export function loadListening() {
  return getListening().catch(() => undefined)
}
