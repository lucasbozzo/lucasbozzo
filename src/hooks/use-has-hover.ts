import { useSyncExternalStore } from 'react'

const HOVER = '(hover: hover)'

function subscribe(onChange: () => void) {
  const query = matchMedia(HOVER)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

/**
 * Whether the main pointer can hover, which fingers cannot. Always true on the server, which cannot
 * know.
 */
export function useHasHover() {
  return useSyncExternalStore(
    subscribe,
    () => matchMedia(HOVER).matches,
    () => true,
  )
}
