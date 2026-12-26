import { Monitor, Moon, Sun, type LucideIcon } from 'lucide-react'

import { Select } from '#/components/ui/Select'
import { setTheme, themes, useTheme, type Theme } from '#/lib/theme'
import { m } from '#/paraglide/messages'

const themeNames: Record<Theme, () => string> = {
  system: m.theme_system,
  light: m.theme_light,
  dark: m.theme_dark,
}

const themeIcons: Record<Theme, LucideIcon> = {
  system: Monitor,
  light: Sun,
  dark: Moon,
}

export function ThemeSelect() {
  const theme = useTheme()

  return (
    <Select
      label={m.theme_label()}
      options={themes.map((value) => ({
        value,
        label: themeNames[value](),
        icon: themeIcons[value],
      }))}
      value={theme}
      onChange={setTheme}
      align="end"
    />
  )
}
