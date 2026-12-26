import { useSyncExternalStore } from 'react'

const SECOND = 1000

const currentSecond = () => Math.floor(Date.now() / SECOND) * SECOND

/**
 * Ticks at the start of every second, and when the tab's visibility changes, because timers stall
 * while it is in the background or the computer sleeps.
 */
function subscribe(onChange: () => void) {
  let timer: ReturnType<typeof setTimeout>

  function tick() {
    clearTimeout(timer)
    onChange()
    timer = setTimeout(tick, SECOND - (Date.now() % SECOND))
  }

  tick()
  document.addEventListener('visibilitychange', tick)

  return () => {
    clearTimeout(timer)
    document.removeEventListener('visibilitychange', tick)
  }
}

/** The current time in milliseconds, updated at the start of every second. */
export function useCurrentSecond() {
  return useSyncExternalStore(subscribe, currentSecond, currentSecond)
}
