import type { LucideIcon } from 'lucide-react'
import type { AnchorHTMLAttributes, Ref } from 'react'

import { bottomNavItem } from '@/components/bottomNavItem'
import { Icon } from '@/components/Icon'
import { cn } from '@/lib/utils'

interface BottomNavAnchorProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  ref?: Ref<HTMLAnchorElement>
  icon: LucideIcon
}

export function BottomNavAnchor({
  icon,
  className,
  children,
  ...props
}: BottomNavAnchorProps) {
  return (
    <a className={cn(bottomNavItem, className)} {...props}>
      <Icon icon={icon} size="lg" />
      {children}
    </a>
  )
}
