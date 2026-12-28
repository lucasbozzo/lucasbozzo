export type DuskType = 'sunset' | 'sunrise'

type Sweep = {
  type: DuskType
  transition: ViewTransition
  /** Whether the horizon is on its way back to where it came from. */
  isReversed: boolean
  /** The latest change that is not on the page yet. */
  pendingChange?: () => void
}

let runningSweep: Sweep | undefined

/**
 * Applies a change of theme while the light of a sunset or sunrise sweeps across the page. The new
 * theme appears behind it. A sweep that is already running turns around where it is when the page
 * should look the other way again.
 *
 * `styles.css` does the motion and the colours. Browsers without view transitions change at once.
 */
export function changeWithDusk(type: DuskType, applyChange: () => void) {
  if (runningSweep) redirectSweep(runningSweep, type !== runningSweep.type, applyChange)
  else if ('startViewTransition' in document) startSweep(type, applyChange)
  else applyChange()
}

/** Applies a change that keeps the look the page has, or is about to have. It starts no sweep. */
export function changeWithoutDusk(applyChange: () => void) {
  if (runningSweep) redirectSweep(runningSweep, runningSweep.isReversed, applyChange)
  else applyChange()
}

function startSweep(type: DuskType, applyChange: () => void) {
  const glow = createGlow(type)
  const transition = document.startViewTransition(() => {
    applyPendingChange(sweep)
    document.body.append(glow)
  })
  const sweep: Sweep = { type, transition, isReversed: false, pendingChange: applyChange }

  runningSweep = sweep
  transition.ready.then(() => applyChangeAtTheEnd(sweep), ignoreSkippedTransition)
  void transition.finished.finally(() => {
    glow.remove()
    runningSweep = undefined
    applyPendingChange(sweep)
  })
}

/**
 * Steers a running sweep towards the look that `applyChange` gives. A change to the old look waits
 * until the horizon is back at its start, because the browser shows the new page live during the
 * sweep.
 */
function redirectSweep(sweep: Sweep, isReversed: boolean, applyChange: () => void) {
  sweep.isReversed = isReversed
  sweep.pendingChange = applyChange

  void sweep.transition.updateCallbackDone.then(() => {
    if (!sweep.isReversed) applyPendingChange(sweep)
  })
  sweep.transition.ready.then(() => steer(sweep), ignoreSkippedTransition)
}

/** Sends the horizon back or onwards from where it is. `reverse()` could jump to the other end. */
function steer({ isReversed }: Sweep) {
  for (const animation of getSweepAnimations()) animation.updatePlaybackRate(isReversed ? -1 : 1)
}

/**
 * Applies the pending change once a reversed sweep is back at its start. Finishing forwards does
 * not count: a sweep can still do so just after it was told to turn around.
 */
function applyChangeAtTheEnd(sweep: Sweep) {
  for (const animation of getSweepAnimations()) {
    animation.addEventListener('finish', () => {
      if (sweep.isReversed && animation.currentTime === 0) applyPendingChange(sweep)
    })
  }
}

function applyPendingChange(sweep: Sweep) {
  const applyChange = sweep.pendingChange
  sweep.pendingChange = undefined
  applyChange?.()
}

const sweepParts = ['::view-transition-new(root)', '::view-transition-group(dusk-glow)']

/** Finds the motion of the horizon and its light, without the fade of an open list. */
function getSweepAnimations() {
  return document.getAnimations().filter(({ effect }) => {
    const part = effect instanceof KeyframeEffect ? effect.pseudoElement : null
    return part !== null && sweepParts.includes(part)
  })
}

/** Creates the light along the horizon, as an element so it can move above both themes. */
function createGlow(type: DuskType) {
  const glow = document.createElement('div')
  glow.className = 'dusk-glow'
  glow.dataset.dusk = type
  glow.ariaHidden = 'true'
  return glow
}

/**
 * Ignores that the browser skips the animation when the tab is hidden. The change still applies.
 */
function ignoreSkippedTransition() {}
