import type { ReactNode } from 'react'

interface TabNavProps {
  label: string
  children: ReactNode
}

export function TabNav({ label, children }: TabNavProps) {
  return (
    <nav
      aria-label={label}
      className="relative flex [scrollbar-width:none] overflow-x-auto"
    >
      {children}
      <span
        aria-hidden="true"
        className="min-w-4 flex-1 border-b-2 border-line-strong"
      />
    </nav>
  )
}
