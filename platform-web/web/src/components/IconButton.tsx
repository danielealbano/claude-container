import type { VariantProps } from 'class-variance-authority'
import type { LucideIcon } from 'lucide-react'

import { Icon } from '@/components/Icon'
import { Button } from '@/components/ui/button'
import type { buttonVariants } from '@/components/ui/buttonVariants'

interface IconButtonProps {
  icon: LucideIcon
  label: string
  variant?: VariantProps<typeof buttonVariants>['variant']
  disabled?: boolean
  onClick: () => void
}

export function IconButton({
  icon,
  label,
  variant = 'ghost',
  disabled,
  onClick,
}: IconButtonProps) {
  return (
    <Button
      size="iconSm"
      variant={variant}
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
    >
      <Icon icon={icon} />
    </Button>
  )
}
