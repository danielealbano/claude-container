import { type ReactNode, useId } from 'react'

import { Text } from '@/components/Text'

interface SidebarGroupProps {
  title: string
  children: ReactNode
}

export function SidebarGroup({ title, children }: SidebarGroupProps) {
  const titleId = useId()
  return (
    <div role="group" aria-labelledby={titleId} className="flex flex-col">
      <Text
        id={titleId}
        size="small"
        tone="faint"
        weight="strong"
        className="px-5 pt-5 pb-1"
      >
        {title}
      </Text>
      {children}
    </div>
  )
}
