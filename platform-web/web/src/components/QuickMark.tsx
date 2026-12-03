import { Star } from 'lucide-react'

import { Mark } from '@/components/Mark'

interface QuickMarkProps {
  label: string
}

export function QuickMark({ label }: QuickMarkProps) {
  return <Mark icon={Star} tone="gold" label={label} />
}
