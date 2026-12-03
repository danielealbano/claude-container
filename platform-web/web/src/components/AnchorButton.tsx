import type { VariantProps } from 'class-variance-authority'
import type { AnchorHTMLAttributes, Ref } from 'react'

import { buttonVariants } from '@/components/ui/buttonVariants'
import { cn } from '@/lib/utils'

interface AnchorButtonProps
  extends
    AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof buttonVariants> {
  ref?: Ref<HTMLAnchorElement>
}

export function AnchorButton({
  className,
  variant,
  size,
  wide,
  ...props
}: AnchorButtonProps) {
  return (
    <a
      className={cn(buttonVariants({ variant, size, wide }), className)}
      {...props}
    />
  )
}
