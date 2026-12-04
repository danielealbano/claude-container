import { CatchBoundary } from '@tanstack/react-router'
import { lazy, Suspense } from 'react'

import { DataState } from '@/components/DataState'
import { HtmlView } from '@/components/HtmlView'
import { ViewFailed } from '@/components/ViewFailed'
import type { FileKind } from '@/lib/fileKinds'

const PdfView = lazy(() =>
  import('@/components/PdfView').then((module) => ({
    default: module.PdfView,
  })),
)

const MarkdownView = lazy(() =>
  import('@/components/MarkdownView').then((module) => ({
    default: module.MarkdownView,
  })),
)

interface FileViewProps {
  kind: FileKind
  file: Blob
  name: string
}

export function FileView({ kind, file, name }: FileViewProps) {
  return (
    <CatchBoundary getResetKey={() => name} errorComponent={ViewFailed}>
      <div className="min-h-[70svh]">
        <Suspense fallback={<DataState loading />}>
          {kind === 'pdf' && <PdfView file={file} />}
          {kind === 'markdown' && <MarkdownView file={file} />}
          {kind === 'html' && <HtmlView file={file} title={name} />}
        </Suspense>
      </div>
    </CatchBoundary>
  )
}
