import type { ReactNode } from 'react'

import { PageFooter } from '@/components/PageFooter'

interface AppShellProps {
  sidebar?: ReactNode
  header?: ReactNode
  bottom?: ReactNode
  children: ReactNode
}

export function AppShell({ sidebar, header, bottom, children }: AppShellProps) {
  return (
    <div className="flex min-h-dvh w-full max-w-400 flex-1 flex-col lg:flex-row">
      {sidebar}
      <div className="flex min-w-0 flex-1 flex-col">
        {header}
        <main className="flex w-full flex-1 flex-col gap-5 px-4 py-5 sm:gap-6 sm:px-6 sm:py-8 lg:px-10">
          {children}
        </main>
        <PageFooter />
        {bottom}
      </div>
    </div>
  )
}
