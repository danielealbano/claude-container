import type { ReactNode } from 'react'

import { Text } from '@/components/Text'

interface RowProps {
  leading?: ReactNode
  title: ReactNode
  description?: ReactNode
  trailing?: ReactNode
  children?: ReactNode
}

export function Row({
  leading,
  title,
  description,
  trailing,
  children,
}: RowProps) {
  return (
    <div className="-mx-2 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-line px-2 py-3 first:border-t-0 first:pt-0 last:pb-0">
      {leading && <div className="flex shrink-0 items-center">{leading}</div>}
      <div className="flex min-w-0 flex-1 basis-32 flex-col gap-0.5">
        <Text as="div" tone="default" weight="strong" className="break-words">
          {title}
        </Text>
        {description && (
          <Text as="div" size="small" className="break-words">
            {description}
          </Text>
        )}
      </div>
      {trailing && (
        <div className="ml-auto flex flex-wrap items-center justify-end gap-2">
          {trailing}
        </div>
      )}
      {children && (
        <div className="flex min-w-0 basis-full flex-col gap-4">{children}</div>
      )}
    </div>
  )
}
