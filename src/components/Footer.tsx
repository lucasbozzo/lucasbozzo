import { LocaleSelect } from '#/components/LocaleSelect'
import { ThemeSelect } from '#/components/ThemeSelect'

/** The negative margin lines the selects' text up with the page's edges, not their padding. */
export function Footer() {
  return (
    <footer className="-mx-2 mt-auto flex justify-between pb-8">
      <LocaleSelect />
      <ThemeSelect />
    </footer>
  )
}
