import type { ReactNode } from 'react'

interface ClusterProps {
  children: ReactNode
}

export function Cluster({ children }: ClusterProps) {
  return <div className="flex flex-wrap items-center gap-4">{children}</div>
}
