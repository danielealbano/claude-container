import type { ComponentProps } from 'react'
import type { ExtraProps } from 'react-markdown'

export function MarkdownImage({
  src,
  alt,
}: ComponentProps<'img'> & ExtraProps) {
  if (!src) return <span>{alt}</span>
  return <img src={src} alt={alt ?? ''} className="max-w-full" />
}
