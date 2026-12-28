import { useRef } from 'react'

const GLIDE = { duration: 250, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' }

/**
 * Slides an element from an earlier place to where it is now, measured at its bottom left corner.
 * Leaves its position free for popups to update while the page scrolls.
 */
function slideFrom(start: DOMRect, element: HTMLElement) {
  const end = element.getBoundingClientRect()
  const offset = `${start.left - end.left}px ${start.bottom - end.bottom}px`
  return element.animate({ translate: [offset, '0px 0px'] }, GLIDE)
}

/**
 * Slides an element to its new place instead of letting it jump. Give it the `ref`, and call
 * `glide` just before it moves. A glide in progress continues from where it is.
 *
 * Does nothing while the element is not on the page, or when the visitor prefers reduced motion.
 */
export function useGlide<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const animation = useRef<Animation>(undefined)

  function glide() {
    const element = ref.current
    if (!element || matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const placeOnScreen = element.getBoundingClientRect()

    requestAnimationFrame(() => {
      animation.current?.cancel()
      animation.current = slideFrom(placeOnScreen, element)
    })
  }

  return { ref, glide }
}
