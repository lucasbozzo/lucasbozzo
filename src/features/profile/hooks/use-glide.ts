import { useRef } from 'react'

const GLIDE = { duration: 250, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' }

/**
 * Slides an element to its new place instead of letting it jump. Call `glide` just before the
 * element moves; it does nothing while the element is not on the page.
 *
 * It animates `translate` rather than the position itself, which popups also update while the page
 * scrolls: a transition there would make them lag behind.
 */
export function useGlide<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const animation = useRef<Animation>(undefined)

  function glide() {
    const element = ref.current
    if (!element || matchMedia('(prefers-reduced-motion: reduce)').matches) return

    /** Includes a glide in progress, so the next one continues from what is on screen. */
    const from = element.getBoundingClientRect()

    requestAnimationFrame(() => {
      animation.current?.cancel()
      const to = element.getBoundingClientRect()
      const offset = `${from.left - to.left}px ${from.bottom - to.bottom}px`
      animation.current = element.animate({ translate: [offset, '0px 0px'] }, GLIDE)
    })
  }

  return { ref, glide }
}
