import { useHotkey } from '@tanstack/react-hotkeys'
import { Monitor, Moon, Sun, type LucideIcon } from 'lucide-react'

import { Select } from '#/components/ui/Select'
import { m } from '#/paraglide/messages'

import { useTheme } from '../hooks/use-theme'
import { changeTheme, themes, toggleTheme, type Theme } from '../stores/theme'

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

/** T for "theme" and "tema". No option starts with it, so it never clashes with typing to pick one. */
const TOGGLE_HOTKEY = 'T'

/**
 * The library treats a focused select as a text field and ignores the key there by default. The
 * site has no text fields. With one, typing a T in it would change the theme, so revisit this then.
 * Holding the key down changes the theme once, not over and over.
 */
const hotkeyOptions = { ignoreInputs: false, requireReset: true }

export function ThemeSelect() {
  const theme = useTheme()

  useHotkey(TOGGLE_HOTKEY, toggleTheme, hotkeyOptions)

  return (
    <Select
      label={m.theme_label()}
      options={themes.map((value) => ({
        value,
        label: themeNames[value](),
        icon: themeIcons[value],
      }))}
      value={theme}
      onChange={changeTheme}
      align="end"
      tooltip={{ text: m.theme_toggle(), hotkey: TOGGLE_HOTKEY }}
    />
  )
}
