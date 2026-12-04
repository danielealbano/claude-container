import { Share2 } from 'lucide-react'

import { Mark } from '@/components/Mark'

interface SharedMarkProps {
  label: string
}

export function SharedMark({ label }: SharedMarkProps) {
  return <Mark icon={Share2} label={label} />
}
