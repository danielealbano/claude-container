import type { ComponentProps } from 'react'
import type { ExtraProps } from 'react-markdown'

import { TextAnchor } from '@/components/TextAnchor'

export function MarkdownAnchor({
  href,
  children,
}: ComponentProps<'a'> & ExtraProps) {
  if (!href) return <span>{children}</span>
  return (
    <TextAnchor href={href} target="_blank" rel="noreferrer" className="inline">
      {children}
    </TextAnchor>
  )
}
