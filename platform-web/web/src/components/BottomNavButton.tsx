import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import { bottomNavItem } from '@/components/bottomNavItem'
import { Icon } from '@/components/Icon'

interface BottomNavButtonProps {
  icon: LucideIcon
  onClick: () => void
  children: ReactNode
}

export function BottomNavButton({
  icon,
  onClick,
  children,
}: BottomNavButtonProps) {
  return (
    <button type="button" onClick={onClick} className={bottomNavItem}>
      <Icon icon={icon} size="lg" />
      {children}
    </button>
  )
}
