import { LocaleSelect } from '#/features/locale/components/LocaleSelect'
import { ThemeSelect } from '#/features/theme/components/ThemeSelect'

/** Shows the settings below every page. Their text lines up with the page's edges. */
export function Footer() {
  return (
    <footer className="-mx-2 mt-auto flex justify-between pb-8">
      <LocaleSelect />
      <ThemeSelect />
    </footer>
  )
}
