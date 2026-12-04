import type { ExtraProps } from 'react-markdown'

const reachable = /^(https?:|mailto:)/i

export function reachableAddress(address: string): string {
  return reachable.test(address) ? address : ''
}

export function diagramSourceOf(block: ExtraProps['node']): string | null {
  const code = block?.children[0]
  if (code?.type !== 'element' || code.tagName !== 'code') return null
  const classes = code.properties.className
  if (!Array.isArray(classes) || !classes.includes('language-mermaid')) {
    return null
  }
  return code.children
    .map((child) => (child.type === 'text' ? child.value : ''))
    .join('')
}
