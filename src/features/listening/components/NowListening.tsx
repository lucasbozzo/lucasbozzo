import { Await } from '@tanstack/react-router'
import { useDeferredValue } from 'react'

import { ExternalLink } from '#/components/ui/Link'
import { m } from '#/paraglide/messages'

import type { Listening } from '../api/listening'
import { useFreshLoaderData } from '../hooks/use-fresh-loader-data'
import { SpotifyIcon } from './SpotifyIcon'

/**
 * Shows what Lucas is listening to on Spotify, or listened to last. The page does not wait for the
 * answer: an empty line holds the place. Later answers are deferred, so the current line stays until
 * the next one is ready.
 */
export function NowListening({ listening }: { listening: Promise<Listening | undefined> }) {
  useFreshLoaderData()
  const latest = useDeferredValue(listening)

  return (
    <Await promise={latest} fallback={<div className="h-5.25" />}>
      {(current) => current && <ListeningLine {...current} />}
    </Await>
  )
}

function ListeningLine({ title, by, url, isPlaying }: Listening) {
  return (
    <p className="flex items-center gap-3 text-xs">
      <SpotifyIcon />
      <span>
        {isPlaying ? m.listening_now() : m.listening_last()}{' '}
        <ExternalLink href={url}>{title}</ExternalLink>, {by}
      </span>
    </p>
  )
}
