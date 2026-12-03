import { Radio as RadioPrimitive } from '@base-ui/react/radio'
import { RadioGroup as RadioGroupPrimitive } from '@base-ui/react/radio-group'

import { cn } from '@/lib/utils'

export function RadioGroup(props: RadioGroupPrimitive.Props) {
  return <RadioGroupPrimitive {...props} />
}

export function RadioMark({ className, ...props }: RadioPrimitive.Root.Props) {
  return (
    <RadioPrimitive.Root
      className={cn(
        'flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full border border-ink-3 bg-field data-checked:border-line-strong',
        className,
      )}
      {...props}
    >
      <RadioPrimitive.Indicator className="size-3 rounded-full bg-ink" />
    </RadioPrimitive.Root>
  )
}

export function RadioSegment({
  className,
  ...props
}: RadioPrimitive.Root.Props) {
  return (
    <RadioPrimitive.Root
      className={cn(
        'inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-edge px-3 text-small font-medium whitespace-nowrap text-ink-2 hover:text-ink data-checked:bg-ink data-checked:text-ground',
        className,
      )}
      {...props}
    />
  )
}
