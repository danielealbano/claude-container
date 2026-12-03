import { cva, type VariantProps } from 'class-variance-authority'
import type { LucideIcon } from 'lucide-react'

import { Icon } from '@/components/Icon'

const markVariants = cva('', {
  variants: {
    tone: { inherit: '', gold: 'fill-accent text-accent-ink' },
  },
  defaultVariants: { tone: 'inherit' },
})

interface MarkProps extends VariantProps<typeof markVariants> {
  icon: LucideIcon
  label: string
}

export function Mark({ icon, label, tone }: MarkProps) {
  return (
    <span title={label} className="inline-flex shrink-0 items-center">
      <Icon icon={icon} className={markVariants({ tone })} />
      <span className="sr-only">{label}</span>
    </span>
  )
}
