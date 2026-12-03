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
}

export function SegmentedControl<T extends string>({
  label,
  segments,
  value,
  onValueChange,
}: SegmentedControlProps<T>) {
  return (
    <RadioGroup
      aria-label={label}
      value={value}
      onValueChange={(next) => {
        const match = segments.find((segment) => segment.value === next)
        if (match) onValueChange(match.value)
      }}
      className="flex gap-0.5 rounded-edge border border-line-strong bg-field p-0.5"
    >
      {segments.map((segment) => (
        <RadioSegment key={segment.value} value={segment.value}>
          {segment.icon && <Icon icon={segment.icon} />}
          {segment.label}
        </RadioSegment>
      ))}
    </RadioGroup>
  )
}
