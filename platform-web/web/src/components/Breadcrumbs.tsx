import { Children, type ReactNode } from 'react'

interface BreadcrumbsProps {
  label: string
  children: ReactNode
}

export function Breadcrumbs({ label, children }: BreadcrumbsProps) {
  return (
    <nav aria-label={label}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-body">
        {Children.map(children, (child) => (
          <li className="flex items-center gap-2 *:min-h-11 after:text-ink-3 after:content-['/'] last:after:hidden">
            {child}
          </li>
        ))}
      </ol>
    </nav>
  )
}
