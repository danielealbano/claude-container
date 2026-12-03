import type { ReactNode } from 'react'

interface BottomBarProps {
  label: string
  children: ReactNode
}

export function BottomBar({ label, children }: BottomBarProps) {
  return (
    <nav
      aria-label={label}
      className="sticky bottom-0 z-30 border-t-2 border-line-strong bg-surface lg:hidden"
    >
      <div className="mx-auto flex max-w-md items-stretch pb-[env(safe-area-inset-bottom)]">
        {children}
      </div>
    </nav>
  )
}
