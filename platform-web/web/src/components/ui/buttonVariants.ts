import { cva } from 'class-variance-authority'

const keyed = 'edge-dots active:translate-x-0.5 active:translate-y-0.5'

export const buttonVariants = cva(
  'inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-edge border font-sans font-medium whitespace-nowrap no-underline transition-[translate,background-color,filter] duration-100 select-none disabled:cursor-not-allowed disabled:border-line disabled:bg-raised disabled:text-ink-3 disabled:hover:brightness-100',
  {
    variants: {
      variant: {
        primary: `border-accent-ink bg-accent text-accent-ink hover:brightness-95 ${keyed}`,
        secondary: `border-line-strong bg-surface text-ink hover:bg-raised ${keyed}`,
        ghost:
          'border-transparent bg-transparent text-ink-2 hover:bg-raised hover:text-ink',
        danger: `border-danger bg-surface text-danger hover:bg-danger hover:text-danger-ink ${keyed}`,
      },
      size: {
        md: 'min-h-12 px-5 text-body',
        sm: 'min-h-11 px-4 text-small',
        row: 'min-h-11 min-w-28 px-4 text-small',
        icon: 'size-12',
        iconSm: 'size-11',
      },
      wide: { true: 'w-full', false: '' },
    },
    defaultVariants: { variant: 'secondary', size: 'md', wide: false },
  },
)
