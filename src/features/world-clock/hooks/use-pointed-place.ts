import { useState, type PointerEvent } from 'react'

/**
 * Tracks which place a mouse or a pen points at. Touch is ignored, because a finger cannot point
 * without a tap.
 */
export function usePointedPlace<P extends { city: string }>(places: readonly P[]) {
  const [pointed, setPointed] = useState<{ city: string; isPointing: boolean }>()

  return {
    /** The last place pointed at, also after the pointer left. The first place before that. */
    place: places.find((place) => place.city === pointed?.city) ?? places[0],
    /** Whether the pointer is on a place now. */
    isPointing: pointed?.isPointing ?? false,
    pointAt({ city }: P, event: PointerEvent) {
      if (event.pointerType !== 'touch') setPointed({ city, isPointing: true })
    },
    leave() {
      setPointed((last) => last && { ...last, isPointing: false })
    },
  }
}
