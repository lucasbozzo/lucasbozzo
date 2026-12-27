import { useSyncExternalStore } from 'react'

import { getTheme, subscribeToTheme, type Theme } from '../stores/theme'

/** The theme that was chosen. The server cannot know it, so it starts as "system". */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribeToTheme, getTheme, () => 'system')
}
