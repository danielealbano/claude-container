import type { ReactNode } from 'react'

import { Accordion } from '@/components/ui/accordion'

interface DisclosureGroupProps {
  open: string[]
  children: ReactNode
}

export function DisclosureGroup({ open, children }: DisclosureGroupProps) {
  return (
    <Accordion multiple defaultValue={open} className="flex flex-col">
      {children}
    </Accordion>
  )
}
