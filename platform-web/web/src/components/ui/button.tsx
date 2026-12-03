import { Button as ButtonPrimitive } from '@base-ui/react/button'
import type { VariantProps } from 'class-variance-authority'

import { buttonVariants } from '@/components/ui/buttonVariants'
import { cn } from '@/lib/utils'

interface ButtonProps
  extends ButtonPrimitive.Props, VariantProps<typeof buttonVariants> {}

export function Button({
  className,
  variant,
  size,
  wide,
  ...props
}: ButtonProps) {
  return (
    <ButtonPrimitive
      className={cn(buttonVariants({ variant, size, wide }), className)}
      {...props}
    />
  )
}
