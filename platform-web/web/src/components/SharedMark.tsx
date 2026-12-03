import { Link2 } from 'lucide-react'

import { Mark } from '@/components/Mark'

interface SharedMarkProps {
  label: string
}

export function SharedMark({ label }: SharedMarkProps) {
  return <Mark icon={Link2} label={label} />
}
