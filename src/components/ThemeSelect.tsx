import { Monitor, Moon, Sun, type LucideIcon } from 'lucide-react'

import { Select } from '#/components/ui/Select'
import { changeAtOnce, changeWithDusk } from '#/lib/dusk'
import { isDark, setTheme, themes, useTheme, type Theme } from '#/lib/theme'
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

/** Animates only a click or tap that changes how the page looks. Keyboard changes are immediate. */
function changeTheme(theme: Theme, nextTheme: Theme, byKeyboard: boolean) {
  const applyChange = () => setTheme(nextTheme)

  if (byKeyboard || isDark(theme) === isDark(nextTheme)) changeAtOnce(applyChange)
  else changeWithDusk(isDark(nextTheme) ? 'sunset' : 'sunrise', applyChange)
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
      onChange={(nextTheme, { byKeyboard }) => changeTheme(theme, nextTheme, byKeyboard)}
      align="end"
    />
  )
}
