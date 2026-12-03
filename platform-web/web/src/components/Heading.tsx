import { cva, type VariantProps } from 'class-variance-authority'
import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

const headingVariants = cva('text-balance text-ink', {
  variants: {
    size: {
      display: 'text-title font-bold sm:text-display',
      title: 'text-title font-bold',
      heading: 'text-heading font-semibold',
    },
  },
  defaultVariants: { size: 'heading' },
})

interface HeadingProps extends VariantProps<typeof headingVariants> {
  level: 1 | 2 | 3
  id?: string
  className?: string
  children: ReactNode
}

export function Heading({
  level,
  size,
  id,
  className,
  children,
}: HeadingProps) {
  const Tag: 'h1' | 'h2' | 'h3' = `h${level}`
  return (
    <Tag id={id} className={cn(headingVariants({ size }), className)}>
      {children}
    </Tag>
  )
}
