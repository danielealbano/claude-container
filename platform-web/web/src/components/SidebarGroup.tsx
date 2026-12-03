import { type ReactNode, useId } from 'react'

import { Text } from '@/components/Text'

interface SidebarGroupProps {
  title: string
  action?: ReactNode
  children: ReactNode
}

export function SidebarGroup({ title, action, children }: SidebarGroupProps) {
  const titleId = useId()
  return (
    <div role="group" aria-labelledby={titleId} className="flex flex-col">
      <div className="flex min-h-11 items-center justify-between gap-2 pr-2 pl-5">
        <Text id={titleId} size="small" tone="faint" weight="strong">
          {title}
        </Text>
        {action}
      </div>
      {children}
    </div>
  )
}
