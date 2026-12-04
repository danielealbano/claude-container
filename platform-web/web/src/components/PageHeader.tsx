import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import { Heading } from '@/components/Heading'
import { Icon } from '@/components/Icon'

interface PageHeaderProps {
  back?: ReactNode
  icon?: LucideIcon
  title: ReactNode
  titleAction?: ReactNode
  meta?: ReactNode
  aside?: ReactNode
  actions?: ReactNode
}

export function PageHeader({
  back,
  icon,
  title,
  titleAction,
  meta,
  aside,
  actions,
}: PageHeaderProps) {
  return (
    <header className="flex flex-col gap-3">
      {back}
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <div className="flex min-w-0 flex-1 basis-64 flex-col gap-2">
          <div className="flex items-center gap-2">
            {icon && <Icon icon={icon} size="lg" className="text-ink-2" />}
            <Heading level={1} size="display" className="min-w-0 break-words">
              {title}
            </Heading>
            {titleAction}
          </div>
          {meta && (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-small text-ink-2">
              {meta}
            </div>
          )}
        </div>
        {aside}
        {actions && (
          <div className="flex w-full flex-wrap items-center gap-2 *:flex-1 sm:w-auto sm:*:flex-none">
            {actions}
          </div>
        )}
      </div>
    </header>
  )
}
