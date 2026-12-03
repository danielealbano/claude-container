import type { ReactNode } from 'react'

import { Heading } from '@/components/Heading'

interface SectionProps {
  title: string
  children: ReactNode
}

export function Section({ title, children }: SectionProps) {
  return (
    <section className="flex flex-col gap-3">
      <Heading level={3} size="heading">
        {title}
      </Heading>
      {children}
    </section>
  )
}
