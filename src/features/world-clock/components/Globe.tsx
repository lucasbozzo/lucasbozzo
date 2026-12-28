import { useSpinningGlobe } from '../hooks/use-spinning-globe'
import type { Coordinates } from '../lib/spinning-globe'

type GlobeProps = {
  place: Coordinates
  /** Whether the globe is faded in. */
  isVisible: boolean
}

/**
 * Shows a faint globe behind the right side of its closest positioned ancestor, with a marker on the
 * place.
 */
export function Globe({ place, isVisible }: GlobeProps) {
  const { hostRef, hasArrived } = useSpinningGlobe(place)
  const isMarked = (isVisible && hasArrived) || undefined

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute top-1/2 -right-8 -z-10 size-80 -translate-y-1/2 lg:-right-32 print:hidden"
    >
      <div
        ref={hostRef}
        data-visible={isVisible || undefined}
        className="size-full opacity-0 hue-rotate-180 invert transition-opacity duration-500 ease-standard data-visible:opacity-25 dark:hue-rotate-0 dark:invert-0"
      />
      <div className="absolute inset-0 opacity-40">
        <div
          data-marked={isMarked}
          className="absolute inset-0 m-auto size-2 scale-50 rounded-full bg-on-accent opacity-0 transition-popup duration-200 ease-standard data-marked:scale-100 data-marked:opacity-100 data-marked:duration-300 motion-reduce:scale-100"
        />
        <div
          data-marked={isMarked}
          className="absolute inset-0 m-auto size-2 rounded-full border border-on-accent opacity-0 data-marked:animate-arrival motion-reduce:hidden"
        />
      </div>
    </div>
  )
}
