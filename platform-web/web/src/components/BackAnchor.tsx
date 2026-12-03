import { ArrowLeft } from 'lucide-react'
import type { AnchorHTMLAttributes, Ref } from 'react'

import { Icon } from '@/components/Icon'
import { cn } from '@/lib/utils'

interface BackAnchorProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  ref?: Ref<HTMLAnchorElement>
}

export function BackAnchor({ className, children, ...props }: BackAnchorProps) {
  return (
    <a
      className={cn(
        '-ml-2 inline-flex min-h-11 max-w-full min-w-0 items-center gap-2 self-start rounded-edge px-2 text-body font-medium text-ink-2 no-underline hover:bg-raised hover:text-ink',
        className,
      )}
      {...props}
    >
      <Icon icon={ArrowLeft} />
      <span className="truncate">{children}</span>
    </a>
  )
}
