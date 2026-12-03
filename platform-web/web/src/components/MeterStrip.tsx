import type { ReactNode } from 'react'

interface MeterStripProps {
  label: string
  children: ReactNode
}

export function MeterStrip({ label, children }: MeterStripProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className="grid grid-cols-2 gap-x-5 gap-y-2 sm:grid-cols-3 xl:grid-cols-6"
    >
      {children}
    </div>
  )
}
