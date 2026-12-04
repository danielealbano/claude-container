import { type ComponentProps, lazy, Suspense } from 'react'
import type { ExtraProps } from 'react-markdown'

import { DataState } from '@/components/DataState'
import { diagramSourceOf } from '@/lib/markdown'

const MarkdownDiagram = lazy(() =>
  import('@/components/MarkdownDiagram').then((module) => ({
    default: module.MarkdownDiagram,
  })),
)

export function MarkdownPre({
  node,
  children,
}: ComponentProps<'pre'> & ExtraProps) {
  const diagram = diagramSourceOf(node)
  if (diagram === null) return <pre>{children}</pre>
  return (
    <Suspense fallback={<DataState loading />}>
      <MarkdownDiagram source={diagram} />
    </Suspense>
  )
}
