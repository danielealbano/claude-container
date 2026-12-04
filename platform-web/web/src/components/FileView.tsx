import { CatchBoundary } from '@tanstack/react-router'
import { lazy, Suspense } from 'react'

import { DataState } from '@/components/DataState'
import { HtmlView } from '@/components/HtmlView'
import { OfficeView } from '@/components/OfficeView'
import { ViewFailed } from '@/components/ViewFailed'
import type { FileSource } from '@/lib/fileKinds'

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

const TextView = lazy(() =>
  import('@/components/TextView').then((module) => ({
    default: module.TextView,
  })),
)

interface FileViewProps {
  source: FileSource
  name: string
}

export function FileView({ source, name }: FileViewProps) {
  return (
    <CatchBoundary getResetKey={() => name} errorComponent={ViewFailed}>
      <div className="min-h-[70svh]">
        <Suspense fallback={<DataState loading />}>
          {source.kind === 'pdf' && <PdfView file={source.file} />}
          {source.kind === 'markdown' && <MarkdownView file={source.file} />}
          {source.kind === 'html' && (
            <HtmlView file={source.file} title={name} />
          )}
          {source.kind === 'text' && (
            <TextView file={source.file} name={name} />
          )}
          {'address' in source && (
            <OfficeView
              kind={source.kind}
              address={source.address}
              title={name}
            />
          )}
        </Suspense>
      </div>
    </CatchBoundary>
  )
}
