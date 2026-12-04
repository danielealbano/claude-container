import type { LucideIcon } from 'lucide-react'

import { Icon } from '@/components/Icon'
import { RadioGroup, RadioSegment } from '@/components/ui/radio'
import { cn } from '@/lib/utils'

export interface Segment<T extends string> {
  value: T
  label: string
  icon?: LucideIcon
}

export interface SegmentedControlProps<T extends string> {
  label: string
  segments: Segment<T>[]
  value: T
  onValueChange: (value: T) => void
  iconsOnly?: boolean
}

export function SegmentedControl<T extends string>({
  label,
  segments,
  value,
  onValueChange,
  iconsOnly = false,
}: SegmentedControlProps<T>) {
  return (
    <RadioGroup
      aria-label={label}
      value={value}
      onValueChange={(next) => {
        const match = segments.find((segment) => segment.value === next)
        if (match) onValueChange(match.value)
      }}
      className={cn(
        'flex gap-0.5 rounded-edge border border-line-strong bg-field p-0.5',
        iconsOnly && 'overflow-x-auto',
      )}
    >
      {segments.map((segment) => (
        <RadioSegment
          key={segment.value}
          value={segment.value}
          title={iconsOnly ? segment.label : undefined}
          className={iconsOnly ? 'min-w-11 px-0' : undefined}
        >
          {segment.icon && <Icon icon={segment.icon} />}
          <span className={iconsOnly ? 'sr-only' : undefined}>
            {segment.label}
          </span>
        </RadioSegment>
      ))}
    </RadioGroup>
  )
}
