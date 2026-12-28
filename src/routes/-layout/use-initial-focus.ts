import { useEffect, useRef } from 'react'

/**
 * Focuses the scroller that gets the returned ref when it appears, so the arrow keys, Space and
 * Page Down scroll it. Browsers send those to the window until something inside has focus.
 *
 * Does nothing when the visitor is already somewhere else, or when the window scrolls instead, as
 * on phones: moving the focus could make a screen reader lose its place.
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
