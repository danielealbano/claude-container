import type { ReactNode } from 'react'

interface RowListProps {
  children: ReactNode
}

export function RowList({ children }: RowListProps) {
  return <div className="flex flex-col">{children}</div>
}
