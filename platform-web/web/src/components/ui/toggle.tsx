import { Toggle as TogglePrimitive } from '@base-ui/react/toggle'
import { ToggleGroup as ToggleGroupPrimitive } from '@base-ui/react/toggle-group'

import { cn } from '@/lib/utils'

export function ToggleGroup<Value extends string>(
  props: ToggleGroupPrimitive.Props<Value>,
) {
  return <ToggleGroupPrimitive {...props} />
}

export function ToggleTile<Value extends string>({
  className,
  ...props
}: TogglePrimitive.Props<Value>) {
  return (
    <TogglePrimitive
      className={cn(
        'inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-edge text-ink-2 hover:bg-raised hover:text-ink data-pressed:bg-ink data-pressed:text-ground',
        className,
      )}
      {...props}
    />
  )
}
