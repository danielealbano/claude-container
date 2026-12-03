import type { AnchorHTMLAttributes, Ref } from 'react'

import { cn } from '@/lib/utils'

interface TabAnchorProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  ref?: Ref<HTMLAnchorElement>
}

export function TabAnchor({ className, ...props }: TabAnchorProps) {
  return (
    <a
      className={cn(
        'inline-flex min-h-11 items-center justify-center gap-2 rounded-edge border border-line-strong px-2 text-small font-medium whitespace-nowrap text-ink-2 no-underline hover:text-ink data-[status=active]:bg-ink data-[status=active]:text-ground md:shrink-0 md:justify-start md:rounded-b-none md:border-0 md:border-b-2 md:px-4 md:text-body md:data-[status=active]:border-2 md:data-[status=active]:border-b-0 md:data-[status=active]:bg-transparent md:data-[status=active]:text-ink',
        className,
      )}
      {...props}
    />
  )
}
