import { cva, type VariantProps } from 'class-variance-authority'
import type { LucideIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

const iconVariants = cva('shrink-0', {
  variants: { size: { sm: 'size-4', md: 'size-5', lg: 'size-6' } },
  defaultVariants: { size: 'md' },
})

interface IconProps extends VariantProps<typeof iconVariants> {
  icon: LucideIcon
  className?: string
}

export function Icon({ icon: Glyph, size, className }: IconProps) {
  return (
    <Glyph
      aria-hidden="true"
      className={cn(iconVariants({ size }), className)}
    />
  )
}
