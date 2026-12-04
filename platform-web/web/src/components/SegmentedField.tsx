import {
  SegmentedControl,
  type SegmentedControlProps,
} from '@/components/SegmentedControl'
import { Text } from '@/components/Text'

export function SegmentedField<T extends string>(
  props: SegmentedControlProps<T>,
) {
  return (
    <div className="flex min-h-12 flex-wrap items-center justify-between gap-x-4 gap-y-2">
      <Text as="span" tone="default" weight="strong" className="min-w-0">
        {props.label}
      </Text>
      <SegmentedControl {...props} />
    </div>
  )
}
