import { useSyncExternalStore } from 'react'

import { getTheme, subscribeToTheme, type Theme } from '../stores/theme'

/** Returns the theme that was chosen. It starts as "system", because the server cannot know it. */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribeToTheme, getTheme, () => 'system')
}
