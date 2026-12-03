import { cva } from 'class-variance-authority'

export const meterVariants = cva('flex min-w-0 flex-col', {
  variants: { size: { md: 'gap-2', sm: 'gap-1' } },
  defaultVariants: { size: 'md' },
})

export const meterTrackVariants = cva('', {
  variants: { size: { md: 'h-3.5', sm: 'h-2' } },
  defaultVariants: { size: 'md' },
})
