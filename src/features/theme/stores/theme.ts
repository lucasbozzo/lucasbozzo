import { changeWithDusk, changeWithoutDusk } from '../lib/dusk'

export const themes = ['system', 'light', 'dark'] as const
export type Theme = (typeof themes)[number]

const STORAGE_KEY = 'theme'

/**
 * Script for `<head>` that applies a saved theme before the first paint, so it never flashes.
 * Without a `data-theme` attribute the theme is "system", which CSS handles without JavaScript.
 */
export const themeScript = `try{const t=localStorage.getItem('${STORAGE_KEY}');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch{}`

/** The theme someone asked for while it is not on the page yet, because the page is still changing. */
let nextTheme: Theme | undefined

const listeners = new Set<() => void>()

function parseTheme(value: string | null | undefined): Theme {
  return value === 'light' || value === 'dark' ? value : 'system'
}

/** Reads the theme on the page now. */
export function getTheme(): Theme {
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
 * Changes the theme, with a sunset or a sunrise when the page will look different. Every change of
 * theme by the visitor goes through here.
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

/** Follows a change of theme in another tab. `key` is null when storage is cleared. */
function handleStorage(event: StorageEvent) {
  if (event.key === STORAGE_KEY || event.key === null) applyTheme(parseTheme(event.newValue))
}

/**
 * Calls the listener after every change of theme, also one made in another tab. Returns a function
 * that stops it.
 */
export function subscribeToTheme(listener: () => void) {
  if (listeners.size === 0) window.addEventListener('storage', handleStorage)
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) window.removeEventListener('storage', handleStorage)
  }
}
