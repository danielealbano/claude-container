import type { VariantProps } from 'class-variance-authority'
import type { LucideIcon } from 'lucide-react'

import { Icon } from '@/components/Icon'
import { Button } from '@/components/ui/button'
import type { buttonVariants } from '@/components/ui/buttonVariants'

interface IconButtonProps {
  icon: LucideIcon
  label: string
  variant?: VariantProps<typeof buttonVariants>['variant']
  onClick: () => void
}

export function IconButton({
  icon,
  label,
  variant = 'ghost',
  onClick,
}: IconButtonProps) {
  return (
    <Button
      size="iconSm"
      variant={variant}
      aria-label={label}
      onClick={onClick}
    >
      <Icon icon={icon} />
    </Button>
  )
}
