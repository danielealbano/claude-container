import { cva, type VariantProps } from 'class-variance-authority'

const dotVariants = cva('inline-block size-2.5 shrink-0', {
  variants: {
    tone: {
      inherit: 'bg-current',
      live: 'bg-ink',
      attention: 'bg-accent outline outline-accent-ink',
      neutral: 'border border-ink-3',
    },
    pulse: { true: 'motion-safe:animate-pulse', false: '' },
  },
  defaultVariants: { tone: 'inherit', pulse: false },
})

type StatusDotProps = VariantProps<typeof dotVariants>

export function StatusDot({ tone, pulse }: StatusDotProps) {
  return <span aria-hidden="true" className={dotVariants({ tone, pulse })} />
}
