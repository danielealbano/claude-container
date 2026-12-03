import type { ReactNode } from 'react'

interface TabNavProps {
  label: string
  children: ReactNode
}

export function TabNav({ label, children }: TabNavProps) {
  return (
    <nav
      aria-label={label}
      className="grid grid-cols-3 gap-1.5 md:flex md:[scrollbar-width:none] md:gap-0 md:overflow-x-auto"
    >
      {children}
      <span
        aria-hidden="true"
        className="hidden min-w-4 flex-1 border-b-2 border-line-strong md:block"
      />
    </nav>
  )
}
