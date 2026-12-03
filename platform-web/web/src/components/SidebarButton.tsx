import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import { Icon } from '@/components/Icon'
import { sidebarItem } from '@/components/sidebarItem'

interface SidebarButtonProps {
  icon: LucideIcon
  onClick: () => void
  children: ReactNode
}

export function SidebarButton({ icon, onClick, children }: SidebarButtonProps) {
  return (
    <button type="button" onClick={onClick} className={sidebarItem}>
      <Icon icon={icon} />
      <span className="min-w-0 flex-1 truncate">{children}</span>
    </button>
  )
}
