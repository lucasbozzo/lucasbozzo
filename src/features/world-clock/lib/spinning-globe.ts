import createGlobe from 'cobe'

/** Latitude and longitude in degrees. */
export type Coordinates = [latitude: number, longitude: number]

/** The share of the remaining turn that the globe covers in one {@link FRAME_DURATION}. */
const EASING = 0.08
/** Milliseconds. One frame of a 60 Hz screen. */
const FRAME_DURATION = 1000 / 60
/** Radians. Below this distance the globe is at its target, and drawing stops. */
const SETTLED = 0.001
const FULL_TURN = 2 * Math.PI
/** Radians. Closer than this, the globe looks like it is there. */
const ARRIVED = 0.05

/** Returns the rotation that puts the coordinates in the middle of the globe. */
function getAngles([latitude, longitude]: Coordinates) {
  return {
    phi: (3 * Math.PI) / 2 - (longitude * Math.PI) / 180,
    theta: (latitude * Math.PI) / 180,
  }
}

/** Returns the signed angle of the shortest turn from one rotation to another. */
function getShortestTurn(from: number, to: number) {
  return ((((to - from + Math.PI) % FULL_TURN) + FULL_TURN) % FULL_TURN) - Math.PI
}

/** Adds a COBE globe to the host. Returns `undefined` if the browser gives no WebGL context. */
function addGlobe(host: HTMLElement, angles: ReturnType<typeof getAngles>) {
  const canvas = document.createElement('canvas')
  canvas.className = 'size-full'
  host.replaceChildren(canvas)

  const size = host.offsetWidth
  const globe = createGlobe(canvas, {
    ...angles,
    devicePixelRatio: Math.min(devicePixelRatio, 2),
    width: size,
    height: size,
    dark: 1,
    diffuse: 1.2,
    mapSamples: 16000,
    mapBrightness: 6,
    baseColor: [0.35, 0.35, 0.35],
    markerColor: [0, 0, 0],
    glowColor: [0, 0, 0],
  })

  if (canvas.getContext('webgl2') ?? canvas.getContext('webgl')) return globe
  globe.destroy()
  host.replaceChildren()
  return undefined
}

/**
 * Draws a globe that fills the host element, and turns it to a place. It draws only while it turns.
 * With reduced motion, it goes to each place at once.
 *
 * It is light on dark. Invert its colors for a light page.
 *
 * Without WebGL, the host stays empty.
 *
 * @param onArrivalChange - Gets `false` when a turn starts, and `true` when the place is in the
 *   middle of the globe. It can get the same value again. Without WebGL, it never gets `true`.
 */
export function createSpinningGlobe(
  host: HTMLElement,
  place: Coordinates,
  onArrivalChange: (hasArrived: boolean) => void,
) {
  const isStill = matchMedia('(prefers-reduced-motion: reduce)').matches
  let target = getAngles(place)
  let { phi, theta } = target
  let frame = 0
  let previousTime: number | undefined
  const globe = addGlobe(host, { phi, theta })

  /** @param time - The timestamp of the animation frame. Leave it out to start a turn. */
  function draw(time?: number) {
    if (!globe) return
    const elapsed = time && previousTime ? time - previousTime : FRAME_DURATION
    previousTime = time
    const share = 1 - (1 - EASING) ** (elapsed / FRAME_DURATION)
    const turn = getShortestTurn(phi, target.phi)
    const tilt = target.theta - theta
    const isSettled = isStill || (Math.abs(turn) < SETTLED && Math.abs(tilt) < SETTLED)

    phi += isSettled ? turn : turn * share
    theta += isSettled ? tilt : tilt * share
    globe.update({ phi, theta })
    if (isSettled || Math.hypot(turn, tilt) < ARRIVED) onArrivalChange(true)
    frame = isSettled ? 0 : requestAnimationFrame(draw)
  }

  draw()

  return {
    turnTo(next: Coordinates) {
      onArrivalChange(false)
      target = getAngles(next)
      cancelAnimationFrame(frame)
      draw()
    },
    destroy() {
      cancelAnimationFrame(frame)
      globe?.destroy()
      host.replaceChildren()
    },
  }
}
