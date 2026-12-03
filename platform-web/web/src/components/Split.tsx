import type { ReactNode } from 'react'

interface SplitProps {
  main: ReactNode
  aside: ReactNode
}

export function Split({ main, aside }: SplitProps) {
  return (
    <div className="grid items-start gap-6 xl:grid-cols-3">
      <div className="flex min-w-0 flex-col gap-4 xl:col-span-2">{main}</div>
      <aside className="flex min-w-0 flex-col gap-6">{aside}</aside>
    </div>
  )
}
