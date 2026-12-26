import { Monitor, Moon, Sun } from 'lucide-react'

import { setTheme, themes, useTheme, type Theme } from '#/lib/theme'
import { m } from '#/paraglide/messages'

const themeNames: Record<Theme, () => string> = {
  system: m.theme_system,
  light: m.theme_light,
  dark: m.theme_dark,
}

/** Cycles through the themes. CSS picks the icon, so it is right before React loads. */
export function ThemeToggle() {
  const theme = useTheme()
  const nextTheme = themes[(themes.indexOf(theme) + 1) % themes.length]
  const label = m.theme_label({ theme: themeNames[theme]() })

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={() => setTheme(nextTheme)}
      className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg hover:bg-wash hover:text-ink"
    >
      <Monitor className="size-4 in-data-theme:hidden" />
      <Sun className="hidden size-4 in-data-[theme=light]:block" />
      <Moon className="hidden size-4 in-data-[theme=dark]:block" />
    </button>
  )
}
