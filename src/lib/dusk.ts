export type DuskType = 'sunset' | 'sunrise'

let runningSweep: ViewTransition | undefined

/**
 * Applies a change of theme while the light of a sunset or sunrise sweeps across the page. The new
 * theme appears behind it.
 *
 * `styles.css` does the motion and the colours. The change is immediate in browsers without view
 * transitions, and when a sweep is already running.
 */
export function changeWithDusk(type: DuskType, applyChange: () => void) {
  if (runningSweep || !('startViewTransition' in document)) {
    changeAtOnce(applyChange)
    return
  }

  const glow = createGlow(type)
  const sweep = document.startViewTransition(() => {
    applyChange()
    document.body.append(glow)
  })

  runningSweep = sweep
  sweep.ready.catch(ignoreSkippedTransition)
  void sweep.finished.finally(() => {
    glow.remove()
    runningSweep = undefined
  })
}

/**
 * Applies a change of theme without the sweep, and ends one that is running. That one applies its
 * own change first, so the latest change always wins.
 */
export function changeAtOnce(applyChange: () => void) {
  if (!runningSweep) {
    applyChange()
    return
  }

  runningSweep.skipTransition()
  void runningSweep.updateCallbackDone.then(applyChange)
}

/** The light along the horizon. It is an element so it can move above both themes. */
function createGlow(type: DuskType) {
  const glow = document.createElement('div')
  glow.className = 'dusk-glow'
  glow.dataset.dusk = type
  glow.ariaHidden = 'true'
  return glow
}

/** The browser skips the animation when the tab is hidden or another change starts. The change itself still applies. */
function ignoreSkippedTransition() {}
