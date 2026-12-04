import { cva } from 'class-variance-authority'

export const badgeVariants = cva(
  'inline-flex items-center gap-2 rounded-edge border px-2 py-0.5 text-small font-medium',
  {
    variants: {
      wrap: { true: '', false: 'whitespace-nowrap' },
      tone: {
        neutral: 'border-line bg-raised text-ink-2',
        live: 'border-ink bg-ink text-ground',
        attention: 'border-accent-ink bg-accent text-accent-ink',
        danger: 'border-danger bg-danger text-danger-ink',
      },
    },
    defaultVariants: { tone: 'neutral', wrap: false },
  },
)
