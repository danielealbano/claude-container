import type { ReactNode } from 'react'

import { PageFooter } from '@/components/PageFooter'

interface AuthShellProps {
  brand: ReactNode
  actions?: ReactNode
  children: ReactNode
}

export function AuthShell({ brand, actions, children }: AuthShellProps) {
  return (
    <div className="flex min-h-dvh w-full max-w-400 flex-1 flex-col">
      <header className="flex items-center justify-between gap-4 border-b-2 border-line-strong px-4 sm:px-6 lg:px-10">
        {brand}
        <div className="flex items-center gap-1.5">{actions}</div>
      </header>
      <main className="flex w-full max-w-2xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6 sm:py-12 lg:px-10">
        {children}
      </main>
      <PageFooter />
    </div>
  )
}
