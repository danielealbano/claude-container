import type { AnchorHTMLAttributes, Ref } from 'react'

import { cn } from '@/lib/utils'

interface TextAnchorProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  ref?: Ref<HTMLAnchorElement>
}

export function TextAnchor({ className, ...props }: TextAnchorProps) {
  return (
    <a
      className={cn(
        'inline-flex items-center gap-1.5 font-medium text-ink underline decoration-ink-3 underline-offset-4 hover:decoration-ink',
        className,
      )}
      {...props}
    />
  )
}
