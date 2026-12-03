import type { ReactNode } from 'react'

interface StepsProps {
  children: ReactNode
}

export function Steps({ children }: StepsProps) {
  return <ol className="flex flex-col gap-6">{children}</ol>
}
