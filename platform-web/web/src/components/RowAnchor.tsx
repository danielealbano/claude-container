import { ChevronRight } from 'lucide-react'
import type { AnchorHTMLAttributes, ReactNode, Ref } from 'react'

import { Icon } from '@/components/Icon'
import { Text } from '@/components/Text'
import { cn } from '@/lib/utils'

interface RowAnchorProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  ref?: Ref<HTMLAnchorElement>
  leading?: ReactNode
  heading: ReactNode
  mark?: ReactNode
  description?: ReactNode
  meta?: ReactNode
  trailing?: ReactNode
}

export function RowAnchor({
  leading,
  heading,
  mark,
  description,
  meta,
  trailing,
  className,
  ...props
}: RowAnchorProps) {
  return (
    <a
      className={cn(
        '-mx-2 flex min-h-16 items-center gap-3 border-t border-line px-2 py-2.5 no-underline first:border-t-0 hover:bg-raised',
        className,
      )}
      {...props}
    >
      {leading && <span className="flex shrink-0 items-center">{leading}</span>}
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="flex items-center gap-2">
          <Text
            as="span"
            tone="default"
            weight="strong"
            className="min-w-0 break-words"
          >
            {heading}
          </Text>
          {mark}
        </span>
        {description && (
          <Text as="span" size="small" className="break-words">
            {description}
          </Text>
        )}
        {meta && (
          <span className="flex flex-wrap items-center gap-2 pt-1.5">
            {meta}
          </span>
        )}
      </span>
      {trailing}
      <Icon icon={ChevronRight} className="text-ink-3" />
    </a>
  )
}
