import type { ReactNode } from 'react'

interface WideTextProps {
  children: ReactNode
}

export function WideText({ children }: WideTextProps) {
  return <span className="max-sm:sr-only">{children}</span>
}
