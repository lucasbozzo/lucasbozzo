import { useEffect, useEffectEvent, useRef, useState } from 'react'

import { createSpinningGlobe, type Coordinates } from '../lib/spinning-globe'

/** Draws a globe in the element that gets `hostRef`, and turns it to each new place. */
export function useSpinningGlobe(place: Coordinates) {
  const hostRef = useRef<HTMLDivElement>(null)
  const globeRef = useRef<ReturnType<typeof createSpinningGlobe>>(null)
  const [hasArrived, setHasArrived] = useState(false)
  const [latitude, longitude] = place

  const startGlobe = useEffectEvent((host: HTMLElement) =>
    createSpinningGlobe(host, place, setHasArrived),
  )

  useEffect(() => {
    if (!hostRef.current) return
    const globe = startGlobe(hostRef.current)
    globeRef.current = globe
    return () => globe.destroy()
  }, [])

  useEffect(() => {
    globeRef.current?.turnTo([latitude, longitude])
  }, [latitude, longitude])

  return {
    hostRef,
    /** Whether the place is in the middle of the globe. */
    hasArrived,
  }
}
