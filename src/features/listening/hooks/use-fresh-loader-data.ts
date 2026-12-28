import { useRouter } from '@tanstack/react-router'
import { useEffect } from 'react'

const MINUTE = 60_000

/**
 * Runs `refresh` every minute while the tab is in front, and when the visitor comes back to it.
 * Returns a function that stops it.
 */
function refreshWhileVisible(refresh: () => void) {
  let timer: ReturnType<typeof setInterval>

  function schedule() {
    clearInterval(timer)
    if (document.visibilityState === 'visible') timer = setInterval(refresh, MINUTE)
  }

  function handleVisibilityChange() {
    if (document.visibilityState === 'visible') refresh()
    schedule()
  }

  schedule()
  document.addEventListener('visibilitychange', handleVisibilityChange)

  return () => {
    clearInterval(timer)
    document.removeEventListener('visibilitychange', handleVisibilityChange)
  }
}

/** Keeps the data of the current route's loaders up to date while someone is looking at it. */
export function useFreshLoaderData() {
  const router = useRouter()

  useEffect(() => refreshWhileVisible(() => void router.invalidate()), [router])
}
