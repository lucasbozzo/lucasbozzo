import { useSyncExternalStore } from 'react'

import { changeWithDusk, changeWithoutDusk } from '#/lib/dusk'

export const themes = ['system', 'light', 'dark'] as const
export type Theme = (typeof themes)[number]

const STORAGE_KEY = 'theme'

/**
 * Runs in <head> before the first paint, so a saved theme never flashes.
 * No `data-theme` attribute means "system", which CSS handles without JavaScript.
 */
export const themeScript = `try{const t=localStorage.getItem('${STORAGE_KEY}');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch{}`

/** The theme someone asked for while it is not on the page yet, because the page is still changing. */
let nextTheme: Theme | undefined

const listeners = new Set<() => void>()

function parseTheme(value: string | null | undefined): Theme {
  return value === 'light' || value === 'dark' ? value : 'system'
}

/** The theme on the page now. */
function getTheme(): Theme {
  return parseTheme(document.documentElement.dataset.theme)
}

function applyTheme(theme: Theme) {
  if (theme === 'system') delete document.documentElement.dataset.theme
  else document.documentElement.dataset.theme = theme
  for (const listener of listeners) listener()
}

/** Applies and saves the theme. If storage is blocked, it lasts until the next page load. */
function setTheme(theme: Theme) {
  nextTheme = undefined
  applyTheme(theme)
  try {
    if (theme === 'system') localStorage.removeItem(STORAGE_KEY)
    else localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    return
  }
}

/**
 * The one way to change the theme, whatever asked for it. When the page will look different, the
 * change comes with a sunset or a sunrise.
 */
export function changeTheme(theme: Theme) {
  const isSameLook = isDark(theme) === isDark(nextTheme ?? getTheme())
  const applyChange = () => setTheme(theme)
  nextTheme = theme

  if (isSameLook) changeWithoutDusk(applyChange)
  else changeWithDusk(isDark(theme) ? 'sunset' : 'sunrise', applyChange)
}

/** Changes to the opposite look of the one the page has, or is about to have. */
export function toggleTheme() {
  changeTheme(isDark(nextTheme ?? getTheme()) ? 'light' : 'dark')
}

/** Whether the page looks dark with this theme, which for "system" depends on the device. */
function isDark(theme: Theme) {
  if (theme === 'system') return window.matchMedia('(prefers-color-scheme: dark)').matches
  return theme === 'dark'
}

/** Keeps other open tabs in step. `key` is null when storage is cleared. */
function handleStorage(event: StorageEvent) {
  if (event.key === STORAGE_KEY || event.key === null) applyTheme(parseTheme(event.newValue))
}

/** Calls the listener after every change of theme, also one made in another tab. */
function subscribeToTheme(listener: () => void) {
  if (listeners.size === 0) window.addEventListener('storage', handleStorage)
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) window.removeEventListener('storage', handleStorage)
  }
}

/** The theme that was chosen. The server cannot know it, so it starts as "system". */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribeToTheme, getTheme, () => 'system')
}
