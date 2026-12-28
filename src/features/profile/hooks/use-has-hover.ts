import { useSyncExternalStore } from 'react'

const HOVER = '(hover: hover)'

function subscribe(onChange: () => void) {
  const query = matchMedia(HOVER)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

/** Whether the main pointer can hover. Fingers cannot. The server cannot know, so it assumes yes. */
export function useHasHover() {
  return useSyncExternalStore(
    subscribe,
    () => matchMedia(HOVER).matches,
    () => true,
  )
}
