import type { LucideIcon } from 'lucide-react'

import { Icon } from '@/components/Icon'
import { RadioGroup, RadioSegment } from '@/components/ui/radio'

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
      className="flex gap-0.5 overflow-x-auto rounded-edge border border-line-strong bg-field p-0.5"
    >
      {segments.map((segment) => (
        <RadioSegment
          key={segment.value}
          value={segment.value}
          title={iconsOnly ? segment.label : undefined}
          className={iconsOnly ? 'min-w-11 px-0' : 'px-2 sm:px-3'}
        >
          {segment.icon && <Icon icon={segment.icon} />}
          <span className={iconsOnly ? 'sr-only' : 'min-w-7 text-center'}>
            {segment.label}
          </span>
        </RadioSegment>
      ))}
    </RadioGroup>
  )
}
