import { Settings } from 'lucide-react'
import type { AnchorHTMLAttributes, Ref } from 'react'

import { Avatar } from '@/components/Avatar'
import { Icon } from '@/components/Icon'
import { cn } from '@/lib/utils'

interface AccountAnchorProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  ref?: Ref<HTMLAnchorElement>
  name: string
  caption: string
}

export function AccountAnchor({
  name,
  caption,
  className,
  ...props
}: AccountAnchorProps) {
  return (
    <a
      className={cn(
        'flex min-h-16 items-center gap-3 px-4 py-2 no-underline hover:bg-raised data-[status=active]:bg-raised',
        className,
      )}
      {...props}
    >
      <Avatar name={name} />
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-small font-medium text-ink">{name}</span>
        <span className="truncate text-small text-ink-2">{caption}</span>
      </span>
      <Icon icon={Settings} className="text-ink-2" />
    </a>
  )
}
