import { cva, type VariantProps } from 'class-variance-authority'
import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

const textVariants = cva('text-pretty', {
  variants: {
    size: { body: 'text-body', small: 'text-small' },
    tone: {
      default: 'text-ink',
      muted: 'text-ink-2',
      faint: 'text-ink-3',
      danger: 'text-danger',
    },
    weight: { normal: 'font-normal', strong: 'font-medium' },
    mono: { true: 'font-mono', false: '' },
  },
  defaultVariants: {
    size: 'body',
    tone: 'muted',
    weight: 'normal',
    mono: false,
  },
})

interface TextProps extends VariantProps<typeof textVariants> {
  as?: 'p' | 'span' | 'div'
  id?: string
  className?: string
  children: ReactNode
}

export function Text({
  as: Tag = 'p',
  size,
  tone,
  weight,
  mono,
  id,
  className,
  children,
}: TextProps) {
  return (
    <Tag
      id={id}
      className={cn(textVariants({ size, tone, weight, mono }), className)}
    >
      {children}
    </Tag>
  )
}
