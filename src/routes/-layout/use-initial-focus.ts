import { useEffect, useRef } from 'react'

/**
 * Focuses a scroller when it appears, unless the visitor is already somewhere else. Browsers send
 * the arrow keys, Space and Page Down to the window until something inside a scroller has focus.
 * Where the window scrolls instead, as on phones, focus stays put: moving it could make a screen
 * reader lose its place for nothing.
 */
export function useInitialFocus<Element extends HTMLElement>() {
  const ref = useRef<Element>(null)

  useEffect(() => {
    const scroller = ref.current
    if (!scroller || scroller.scrollHeight <= scroller.clientHeight) return
    if (document.activeElement === document.body) scroller.focus({ preventScroll: true })
  }, [])

  return ref
}
