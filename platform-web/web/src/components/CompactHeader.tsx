import type { ReactNode } from 'react'

import { Heading } from '@/components/Heading'

interface CompactHeaderProps {
  level?: 1 | 2 | 3
  back?: ReactNode
  title: string
  titleAction?: ReactNode
  editor?: ReactNode
  meta?: ReactNode
  actions?: ReactNode
  children?: ReactNode
}

export function CompactHeader({
  level = 1,
  back,
  title,
  titleAction,
  editor,
  meta,
  actions,
  children,
}: CompactHeaderProps) {
  return (
    <header className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:flex-nowrap sm:items-start">
        <div className="contents sm:flex sm:min-w-0 sm:flex-1 sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-1">
          {back && (
            <div className="flex min-w-0 flex-1 sm:flex-none">{back}</div>
          )}
          <div className="order-3 flex min-w-0 basis-full items-center gap-1 sm:order-none sm:basis-auto">
            <Heading
              level={level}
              className={editor ? 'sr-only' : 'min-w-0 break-words'}
            >
              {title}
            </Heading>
            {editor || titleAction}
          </div>
          {meta && (
            <div className="order-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-small text-ink-2 sm:order-none">
              {meta}
            </div>
          )}
        </div>
        {actions && (
          <div className="order-2 ml-auto flex shrink-0 items-center gap-2 sm:order-last sm:min-h-11">
            {actions}
          </div>
        )}
      </div>
      {children}
    </header>
  )
}
