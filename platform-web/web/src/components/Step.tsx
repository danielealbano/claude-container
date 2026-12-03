import type { ReactNode } from 'react'

import { Heading } from '@/components/Heading'

interface StepProps {
  number: number
  title: string
  children: ReactNode
}

export function Step({ number, title, children }: StepProps) {
  return (
    <li className="flex gap-3">
      <span
        aria-hidden="true"
        className="grid size-8 shrink-0 place-items-center rounded-edge bg-ink text-small font-bold text-ground"
      >
        {number}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-3 pt-0.5">
        <Heading level={3}>{title}</Heading>
        {children}
      </div>
    </li>
  )
}
