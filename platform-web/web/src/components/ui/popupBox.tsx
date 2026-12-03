import type { ReactNode } from 'react'

import { Halftone } from '@/components/ui/halftone'
import { popupSurface } from '@/components/ui/popupSurface'
import { cn } from '@/lib/utils'

interface PopupBoxProps {
  className?: string
  children: ReactNode
}

export function PopupBox({ className, children }: PopupBoxProps) {
  return (
    <>
      <Halftone />
      <div className={cn(popupSurface, className)}>{children}</div>
    </>
  )
}
