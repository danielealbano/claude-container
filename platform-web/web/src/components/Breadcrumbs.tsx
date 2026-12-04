import { Children, type ReactNode } from 'react'

import { Text } from '@/components/Text'

interface BreadcrumbsProps {
  label: string
  current?: string
  note?: string
  children: ReactNode
}

export function Breadcrumbs({
  label,
  current,
  note,
  children,
}: BreadcrumbsProps) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <nav aria-label={label}>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-body">
          {Children.map(children, (child) => (
            <li className="flex items-center gap-2 *:min-h-11 *:min-w-11 *:justify-center after:text-ink-3 after:content-['/'] last:after:hidden">
              {child}
            </li>
          ))}
          {current && (
            <li aria-current="page" className="font-medium break-all text-ink">
              {current}
            </li>
          )}
        </ol>
      </nav>
      {note && <Text size="small">{note}</Text>}
    </div>
  )
}
