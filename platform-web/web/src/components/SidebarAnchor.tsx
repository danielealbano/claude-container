import type { LucideIcon } from 'lucide-react'
import type { AnchorHTMLAttributes, ReactNode, Ref } from 'react'

import { Icon } from '@/components/Icon'
import { sidebarItem } from '@/components/sidebarItem'
import { cn } from '@/lib/utils'

interface SidebarAnchorProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  ref?: Ref<HTMLAnchorElement>
  icon: LucideIcon
  trailing?: ReactNode
}

export function SidebarAnchor({
  icon,
  trailing,
  className,
  children,
  ...props
}: SidebarAnchorProps) {
  return (
    <a className={cn(sidebarItem, className)} {...props}>
      <Icon icon={icon} />
      <span className="min-w-0 flex-1 truncate">{children}</span>
      {trailing}
    </a>
  )
}
