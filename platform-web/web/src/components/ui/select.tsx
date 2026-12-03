import { Select as SelectPrimitive } from '@base-ui/react/select'
import { Check, ChevronsUpDown } from 'lucide-react'

import { fieldVariants } from '@/components/ui/fieldVariants'
import { PopupBox } from '@/components/ui/popupBox'
import {
  popupFrame,
  popupItem,
  popupPositioner,
} from '@/components/ui/popupSurface'
import { cn } from '@/lib/utils'

export interface SelectOption {
  value: string
  label: string
}

interface SelectProps {
  id: string
  options: SelectOption[]
  value: string
  onValueChange: (value: string) => void
  className?: string
}

export function Select({
  id,
  options,
  value,
  onValueChange,
  className,
}: SelectProps) {
  return (
    <SelectPrimitive.Root
      items={options}
      value={value}
      onValueChange={(next: string | null) => {
        if (next !== null) onValueChange(next)
      }}
    >
      <SelectPrimitive.Trigger
        id={id}
        className={cn(
          fieldVariants,
          'flex cursor-pointer items-center justify-between gap-3 text-left',
          className,
        )}
      >
        <SelectPrimitive.Value className="min-w-0 truncate" />
        <SelectPrimitive.Icon className="text-ink-2">
          <ChevronsUpDown aria-hidden="true" className="size-5" />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Positioner
          className={popupPositioner}
          sideOffset={6}
          alignItemWithTrigger={false}
        >
          <SelectPrimitive.Popup
            className={cn(popupFrame, 'min-w-(--anchor-width)')}
          >
            <PopupBox>
              <SelectPrimitive.List>
                {options.map((option) => (
                  <SelectPrimitive.Item
                    key={option.value}
                    value={option.value}
                    className={popupItem}
                  >
                    <SelectPrimitive.ItemText>
                      {option.label}
                    </SelectPrimitive.ItemText>
                    <SelectPrimitive.ItemIndicator className="ml-auto">
                      <Check aria-hidden="true" className="size-5" />
                    </SelectPrimitive.ItemIndicator>
                  </SelectPrimitive.Item>
                ))}
              </SelectPrimitive.List>
            </PopupBox>
          </SelectPrimitive.Popup>
        </SelectPrimitive.Positioner>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  )
}
