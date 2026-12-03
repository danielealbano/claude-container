import { cva, type VariantProps } from 'class-variance-authority'
import type { ReactNode } from 'react'

const columnsVariants = cva('grid items-start gap-6', {
  variants: {
    count: {
      two: 'lg:grid-cols-2',
      three: 'md:grid-cols-2 2xl:grid-cols-3',
    },
    stretch: { true: 'items-stretch', false: '' },
  },
  defaultVariants: { count: 'two', stretch: false },
})

interface ColumnsProps extends VariantProps<typeof columnsVariants> {
  children: ReactNode
}

export function Columns({ count, stretch, children }: ColumnsProps) {
  return <div className={columnsVariants({ count, stretch })}>{children}</div>
}
