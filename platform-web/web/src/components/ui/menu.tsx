import { Menu as MenuPrimitive } from '@base-ui/react/menu'
import type { ReactNode } from 'react'

import { PopupBox } from '@/components/ui/popupBox'
import {
  popupFrame,
  popupItem,
  popupPositioner,
} from '@/components/ui/popupSurface'
import { cn } from '@/lib/utils'

export function Menu(props: MenuPrimitive.Root.Props) {
  return <MenuPrimitive.Root {...props} />
}

export function MenuTrigger(props: MenuPrimitive.Trigger.Props) {
  return <MenuPrimitive.Trigger {...props} />
}

interface MenuContentProps {
  className?: string
  children: ReactNode
}

export function MenuContent({ className, children }: MenuContentProps) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner
        className={popupPositioner}
        sideOffset={6}
        align="end"
      >
        <MenuPrimitive.Popup className={popupFrame}>
          <PopupBox className={cn('min-w-56', className)}>{children}</PopupBox>
        </MenuPrimitive.Popup>
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  )
}

export function MenuItem({ className, ...props }: MenuPrimitive.Item.Props) {
  return <MenuPrimitive.Item className={cn(popupItem, className)} {...props} />
}
