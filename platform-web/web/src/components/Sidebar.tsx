import type { ReactNode } from 'react'

interface SidebarProps {
  brand: ReactNode
  label: string
  action?: ReactNode
  footer?: ReactNode
  children: ReactNode
}

export function Sidebar({
  brand,
  label,
  action,
  footer,
  children,
}: SidebarProps) {
  return (
    <aside className="hidden w-64 shrink-0 border-r-2 border-line-strong lg:block">
      <div className="sticky top-0 flex h-dvh flex-col">
        <div className="flex min-h-16 items-center px-5">{brand}</div>
        {action && <div className="px-4 pb-2">{action}</div>}
        <nav
          aria-label={label}
          className="flex min-h-0 flex-1 flex-col overflow-y-auto"
        >
          {children}
        </nav>
        {footer && (
          <div className="flex flex-col border-t-2 border-line-strong">
            {footer}
          </div>
        )}
      </div>
    </aside>
  )
}
