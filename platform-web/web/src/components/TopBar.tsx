import type { ReactNode } from 'react'

interface TopBarProps {
  brand: ReactNode
  actions?: ReactNode
}

export function TopBar({ brand, actions }: TopBarProps) {
  return (
    <header className="flex min-h-14 items-center justify-between gap-4 border-b-2 border-line-strong px-4 sm:px-6 lg:hidden">
      {brand}
      {actions && <div className="flex items-center gap-1.5">{actions}</div>}
    </header>
  )
}
