import type { ReactNode } from 'react'

interface NestedProps {
  children: ReactNode
}

export function Nested({ children }: NestedProps) {
  return <div className="ml-2 border-l border-line pl-4">{children}</div>
}
