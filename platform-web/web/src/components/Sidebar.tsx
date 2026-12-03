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
      <div className="sticky top-0 flex max-h-dvh flex-col overflow-y-auto pb-4">
        <div className="flex min-h-16 items-center px-5">{brand}</div>
        {action && <div className="px-4 pb-4">{action}</div>}
        <nav aria-label={label} className="flex flex-col">
          {children}
        </nav>
        {footer && (
          <div className="mt-4 flex flex-col border-t border-line pt-2">
            {footer}
          </div>
        )}
      </div>
    </aside>
  )
}
