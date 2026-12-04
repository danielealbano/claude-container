import { Plus } from 'lucide-react'
import type { ReactNode } from 'react'

import { Icon } from '@/components/Icon'
import { Row } from '@/components/Row'

interface AddRowProps {
  title: string
  children: ReactNode
}

export function AddRow({ title, children }: AddRowProps) {
  return (
    <Row leading={<Icon icon={Plus} className="text-ink-2" />} title={title}>
      {children}
    </Row>
  )
}
