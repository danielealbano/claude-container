import { type RefCallback, useCallback } from 'react'

import { openCode } from '@/lib/codeView'

interface CodeViewProps {
  text: string
  name: string
}

export function CodeView({ text, name }: CodeViewProps) {
  const host: RefCallback<HTMLDivElement> = useCallback(
    (element) => (element ? openCode(element, text, name) : undefined),
    [text, name],
  )
  return (
    <div
      ref={host}
      className="overflow-hidden rounded-edge border border-line bg-field text-term"
    />
  )
}
