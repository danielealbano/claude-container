import { type AnchorHTMLAttributes, type Ref, useCallback } from 'react'

import { assignRef } from '@/lib/refs'
import { cn } from '@/lib/utils'

interface TabAnchorProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  ref?: Ref<HTMLAnchorElement>
  'data-status'?: string
}

export function TabAnchor({ className, ref, ...props }: TabAnchorProps) {
  const active = props['data-status'] === 'active'
  const attach = useCallback(
    (tab: HTMLAnchorElement | null) => {
      assignRef(ref, tab)
      const strip = tab?.parentElement
      if (!active || !tab || !strip) return
      strip.scrollLeft =
        tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2
    },
    [active, ref],
  )
  return (
    <a
      ref={attach}
      className={cn(
        'inline-flex min-h-11 shrink-0 items-center gap-2 rounded-t-edge border-b-2 border-line-strong px-3 text-body font-medium whitespace-nowrap text-ink-2 no-underline hover:text-ink data-[status=active]:border-2 data-[status=active]:border-b-0 data-[status=active]:text-ink sm:px-4',
        className,
      )}
      {...props}
    />
  )
}
