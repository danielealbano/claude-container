import type { Ref } from 'react'

export function showAtTop(node: HTMLElement | null): void {
  node?.scrollIntoView({ block: 'start' })
}

export function assignRef<T>(ref: Ref<T> | undefined, node: T | null): void {
  if (typeof ref === 'function') ref(node)
  else if (ref) ref.current = node
}
