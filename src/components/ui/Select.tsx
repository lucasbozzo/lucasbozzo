import {
  Select as SelectRoot,
  SelectContent,
  SelectItem,
  SelectItemIcon,
  SelectItemIndicator,
  SelectTrigger,
  SelectValue,
} from '@ui-sdk/react/select'
import { Check, ChevronDown, type LucideIcon } from 'lucide-react'

import { Tooltip, type TooltipHint } from '#/components/ui/Tooltip'

export type SelectOption<Value extends string> = {
  value: Value
  label: string
  icon?: LucideIcon
  /** Set it when the label is in another language than the page, so screen readers pronounce it right. */
  lang?: string
}

type SelectChangeDetails = {
  /** Whether a key made the choice, not a click or tap. */
  byKeyboard: boolean
}

type SelectProps<Value extends string> = {
  /** Names the control for screen readers. It is not shown. */
  label: string
  options: readonly SelectOption<Value>[]
  value: Value
  onChange: (value: Value, details: SelectChangeDetails) => void
  /** Edge of the button that the list lines up with. */
  align?: 'start' | 'end'
  tooltip?: TooltipHint
}

/** Picks one option from a short list. One option is always selected. */
export function Select<Value extends string>({
  label,
  options,
  value,
  onChange,
  align = 'start',
  tooltip,
}: SelectProps<Value>) {
  const SelectedIcon = options.find((option) => option.value === value)?.icon

  const trigger = (
    <SelectTrigger
      aria-label={label}
      className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-xs transition-[color,background-color] duration-150 ease-[ease] hover:bg-wash hover:text-ink data-open:bg-wash data-open:text-ink"
    >
      {SelectedIcon && <SelectedIcon aria-hidden className="mr-0.5 size-3.5" />}
      <SelectValue />
      <ChevronDown aria-hidden className="size-3" />
    </SelectTrigger>
  )

  return (
    <SelectRoot
      items={options.map((option) => ({ value: option.value, label: option.label }))}
      value={value}
      onValueChange={(nextValue, { event }) => {
        if (nextValue !== null) onChange(nextValue, { byKeyboard: event instanceof KeyboardEvent })
      }}
    >
      {tooltip ? <Tooltip {...tooltip}>{trigger}</Tooltip> : trigger}
      <SelectContent
        align={align}
        sideOffset={4}
        className="min-w-(--anchor-width) origin-(--transform-origin) rounded-lg border border-line-strong bg-surface p-1 text-xs text-ink-muted shadow-lg transition-[opacity,scale] duration-150 ease-out outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-[opacity] motion-reduce:data-ending-style:scale-100 motion-reduce:data-starting-style:scale-100"
      >
        {options.map(({ icon: Icon, ...option }) => (
          <SelectItem
            key={option.value}
            value={option.value}
            lang={option.lang}
            className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 outline-none data-highlighted:bg-wash data-highlighted:text-ink data-selected:text-ink"
          >
            {Icon && (
              <SelectItemIcon>
                <Icon className="size-3.5" />
              </SelectItemIcon>
            )}
            {option.label}
            <SelectItemIndicator className="ml-auto pl-2">
              <Check aria-hidden className="size-3" />
            </SelectItemIndicator>
          </SelectItem>
        ))}
      </SelectContent>
    </SelectRoot>
  )
}
