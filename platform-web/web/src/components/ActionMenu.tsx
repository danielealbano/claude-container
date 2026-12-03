import { Ellipsis, type LucideIcon } from 'lucide-react'

import { Icon } from '@/components/Icon'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@/components/ui/menu'

export interface MenuAction {
  id: string
  label: string
  icon: LucideIcon
  danger?: boolean
  onSelect: () => void
}

interface ActionMenuProps {
  label: string
  actions: MenuAction[]
}

export function ActionMenu({ label, actions }: ActionMenuProps) {
  if (actions.length === 0) return null
  return (
    <Menu>
      <MenuTrigger
        aria-label={label}
        className={buttonVariants({ variant: 'ghost', size: 'iconSm' })}
      >
        <Icon icon={Ellipsis} size="lg" />
      </MenuTrigger>
      <MenuContent>
        {actions.map((action) => (
          <MenuItem
            key={action.id}
            onClick={action.onSelect}
            className={action.danger ? 'text-danger' : undefined}
          >
            <Icon icon={action.icon} />
            {action.label}
          </MenuItem>
        ))}
      </MenuContent>
    </Menu>
  )
}
