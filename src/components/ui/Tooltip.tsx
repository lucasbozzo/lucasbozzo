import {
  Tooltip as TooltipRoot,
  TooltipContent,
  TooltipShortcut,
  TooltipTrigger,
} from '@ui-sdk/react/tooltip'
import type { ReactElement } from 'react'

export type TooltipHint = {
  text: string
  /** Key that does the same from anywhere on the page. The tooltip only shows it. */
  hotkey?: string
}

type TooltipProps = TooltipHint & {
  /** The control that the tooltip explains. */
  children: ReactElement
}

/** Explains a control on hover and keyboard focus. Touch screens never show it. */
export function Tooltip({ text, hotkey, children }: TooltipProps) {
  return (
    <TooltipRoot shortcut={hotkey}>
      <TooltipTrigger render={children} />
      <TooltipContent
        sideOffset={6}
        className="origin-(--transform-origin) rounded-md border border-line-strong bg-surface px-2 py-1 text-xs text-ink-muted shadow-lg transition-[opacity,scale] duration-150 ease-out data-ending-style:scale-95 data-ending-style:opacity-0 data-instant:transition-none data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-[opacity] motion-reduce:data-ending-style:scale-100 motion-reduce:data-starting-style:scale-100"
      >
        <span className="flex items-center gap-1.5">
          {text}
          {hotkey && (
            <TooltipShortcut className="inline-flex h-4 min-w-4 items-center justify-center rounded-sm border border-line-strong bg-wash px-1 font-sans text-[10px] leading-none font-medium text-ink-muted select-none" />
          )}
        </span>
      </TooltipContent>
    </TooltipRoot>
  )
}
