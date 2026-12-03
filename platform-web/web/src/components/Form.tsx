import { cva, type VariantProps } from 'class-variance-authority'
import type { FormEventHandler, ReactNode } from 'react'

const formVariants = cva('flex', {
  variants: {
    layout: {
      stacked: 'flex-col gap-5',
      inline: 'flex-wrap items-start gap-2 *:first:min-w-40 *:first:flex-1',
    },
  },
  defaultVariants: { layout: 'stacked' },
})

interface FormProps extends VariantProps<typeof formVariants> {
  id?: string
  onSubmit: FormEventHandler<HTMLFormElement>
  children: ReactNode
}

export function Form({ id, onSubmit, layout, children }: FormProps) {
  return (
    <form
      id={id}
      onSubmit={onSubmit}
      noValidate
      className={formVariants({ layout })}
    >
      {children}
    </form>
  )
}
