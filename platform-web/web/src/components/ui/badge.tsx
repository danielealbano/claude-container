import type { VariantProps } from 'class-variance-authority'
import type { ReactNode } from 'react'

import { badgeVariants } from '@/components/ui/badgeVariants'
import { cn } from '@/lib/utils'

interface BadgeProps extends VariantProps<typeof badgeVariants> {
  className?: string
  children: ReactNode
}

export function Badge({ tone, wrap, className, children }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ tone, wrap }), className)}>
      {children}
    </span>
  )
}
