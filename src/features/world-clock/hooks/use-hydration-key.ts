import { useHydrated } from '@tanstack/react-router'

/**
 * Returns a `key` that changes right after hydration. It replaces the element that has it, and with
 * it the server's outdated text, which React would keep.
 */
export function useHydrationKey() {
  return useHydrated() ? 'browser' : 'server'
}
