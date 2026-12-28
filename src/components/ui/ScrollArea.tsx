import {
  ScrollArea as ScrollAreaRoot,
  ScrollAreaContent,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from '@ui-sdk/react/scroll-area'
import type { ComponentProps } from 'react'

type ScrollAreaProps = Omit<ComponentProps<typeof ScrollAreaViewport>, 'className' | 'children'> & {
  /** Size of the area. It scrolls when its content is taller. */
  className?: string
  children: ComponentProps<'div'>['children']
}

/**
 * Scrolls its content, with a slim scrollbar in the theme's colours. Other props go to the
 * viewport, the element that scrolls. It shows a focus outline only when Tab can reach it.
 */
export function ScrollArea({ className, children, ...viewportProps }: ScrollAreaProps) {
  return (
    <ScrollAreaRoot className={className}>
      <ScrollAreaViewport {...viewportProps} className="size-full [&[tabindex='-1']]:outline-none">
        <ScrollAreaContent>{children}</ScrollAreaContent>
      </ScrollAreaViewport>
      <ScrollAreaScrollbar className="group/scrollbar w-3 px-0.75 opacity-0 transition-opacity duration-150 ease-standard data-visible:opacity-100 print:hidden">
        <ScrollAreaThumb className="w-full rounded-full bg-ink-faint transition-colors duration-150 ease-standard group-hover/scrollbar:bg-ink-muted data-dragging:bg-ink-muted" />
      </ScrollAreaScrollbar>
    </ScrollAreaRoot>
  )
}
