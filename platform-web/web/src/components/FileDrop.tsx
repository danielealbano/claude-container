import { type DragEvent, type ReactNode, useState } from 'react'

import { type Upload, uploadsFromDrop } from '@/lib/uploads'
import { cn } from '@/lib/utils'

function carriesFiles(event: DragEvent): boolean {
  return event.dataTransfer.types.includes('Files')
}

interface FileDropProps {
  onUploads: (uploads: Upload[]) => void
  onError: () => void
  children: ReactNode
}

export function FileDrop({ onUploads, onError, children }: FileDropProps) {
  const [depth, setDepth] = useState(0)
  return (
    <div
      data-over={depth > 0 ? '' : undefined}
      onDragEnter={(event) => {
        if (!carriesFiles(event)) return
        event.preventDefault()
        setDepth((current) => current + 1)
      }}
      onDragOver={(event) => {
        if (carriesFiles(event)) event.preventDefault()
      }}
      onDragLeave={(event) => {
        if (carriesFiles(event)) setDepth((current) => Math.max(0, current - 1))
      }}
      onDrop={(event) => {
        if (!carriesFiles(event)) return
        event.preventDefault()
        setDepth(0)
        uploadsFromDrop(event.dataTransfer).then(onUploads, onError)
      }}
      className={cn(
        'rounded-edge outline-offset-4 outline-accent-ink outline-dashed',
        depth > 0 ? 'outline-2' : 'outline-0',
      )}
    >
      {children}
    </div>
  )
}
