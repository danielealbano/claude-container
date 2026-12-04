import { Plus } from 'lucide-react'

import { Icon } from '@/components/Icon'
import { Button } from '@/components/ui/button'

interface AddButtonProps {
  label: string
  onClick: () => void
}

export function AddButton({ label, onClick }: AddButtonProps) {
  return (
    <Button size="sm" onClick={onClick}>
      <Icon icon={Plus} />
      {label}
    </Button>
  )
}
