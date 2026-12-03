import type { ReactNode } from 'react'

interface StatListProps {
  children: ReactNode
}

export function StatList({ children }: StatListProps) {
  return (
    <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
      {children}
    </span>
  )
}
