import { Upload } from 'lucide-react'
import { useId } from 'react'

import { Icon } from '@/components/Icon'

interface DropZoneProps {
  label: string
  onFiles: (files: File[]) => void
}

export function DropZone({ label, onFiles }: DropZoneProps) {
  const inputId = useId()
  return (
    <label
      htmlFor={inputId}
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault()
        onFiles(Array.from(event.dataTransfer.files))
      }}
      className="flex min-h-20 cursor-pointer items-center justify-center gap-3 rounded-edge border border-dashed border-ink-3 px-4 py-4 text-center text-body font-medium text-ink hover:border-line-strong hover:bg-raised has-focus-visible:border-line-strong"
    >
      <Icon icon={Upload} size="lg" className="text-ink-2" />
      {label}
      <input
        id={inputId}
        type="file"
        multiple
        className="sr-only"
        onChange={(event) => {
          onFiles(Array.from(event.target.files ?? []))
          event.target.value = ''
        }}
      />
    </label>
  )
}
