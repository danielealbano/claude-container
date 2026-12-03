import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import { Icon } from '@/components/Icon'

interface StatProps {
  icon: LucideIcon
  label: string
  children: ReactNode
}

export function Stat({ icon, label, children }: StatProps) {
  return (
    <span title={label} className="inline-flex min-w-0 items-center gap-1.5">
      <Icon icon={icon} size="sm" />
      <span className="sr-only">{label}</span>
      <span className="truncate">{children}</span>
    </span>
  )
}
