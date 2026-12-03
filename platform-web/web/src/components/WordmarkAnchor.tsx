import type { AnchorHTMLAttributes, Ref } from 'react'

import { Wordmark } from '@/components/Wordmark'
import { cn } from '@/lib/utils'

interface WordmarkAnchorProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  ref?: Ref<HTMLAnchorElement>
}

export function WordmarkAnchor({ className, ...props }: WordmarkAnchorProps) {
  return (
    <a
      className={cn('inline-flex text-ink no-underline', className)}
      {...props}
    >
      <Wordmark />
    </a>
  )
}
