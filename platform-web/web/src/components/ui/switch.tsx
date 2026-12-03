import { Switch as SwitchPrimitive } from '@base-ui/react/switch'

import { cn } from '@/lib/utils'

export function Switch({ className, ...props }: SwitchPrimitive.Root.Props) {
  return (
    <SwitchPrimitive.Root
      className={cn(
        'relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-edge border border-ink-3 bg-field data-checked:border-ink data-checked:bg-ink',
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb className="block size-5 translate-x-1 rounded-edge bg-ink-3 transition-transform duration-100 data-checked:translate-x-7 data-checked:bg-ground" />
    </SwitchPrimitive.Root>
  )
}
