import { Collapsible as CollapsiblePrimitive } from '@base-ui/react/collapsible'

import { cn } from '@/lib/utils'

export function Collapsible({
  className,
  ...props
}: CollapsiblePrimitive.Root.Props) {
  return (
    <CollapsiblePrimitive.Root
      className={cn('rounded-edge border border-line', className)}
      {...props}
    />
  )
}

export function CollapsibleTrigger({
  className,
  ...props
}: CollapsiblePrimitive.Trigger.Props) {
  return (
    <CollapsiblePrimitive.Trigger
      className={cn(
        'group flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-edge px-3 text-left text-small font-medium text-ink hover:bg-raised',
        className,
      )}
      {...props}
    />
  )
}

export function CollapsiblePanel({
  className,
  ...props
}: CollapsiblePrimitive.Panel.Props) {
  return (
    <CollapsiblePrimitive.Panel
      className={cn('border-t border-line p-3', className)}
      {...props}
    />
  )
}
