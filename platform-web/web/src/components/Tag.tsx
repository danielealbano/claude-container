import type { ReactNode } from 'react'

interface TagProps {
  children: ReactNode
}

export function Tag({ children }: TagProps) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-edge border border-line px-1.5 text-small font-medium whitespace-nowrap text-ink-2">
      {children}
    </span>
  )
}
