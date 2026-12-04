import {
  File,
  FileCode,
  FileCodeCorner,
  FilePenLine,
  FileSpreadsheet,
  FileText,
  FileType,
  type LucideIcon,
  Presentation,
} from 'lucide-react'

import { Icon } from '@/components/Icon'
import { type FileKind, fileKindOf } from '@/lib/fileKinds'

const icons: Record<FileKind, LucideIcon> = {
  pdf: FileText,
  markdown: FileType,
  html: FileCode,
  word: FilePenLine,
  excel: FileSpreadsheet,
  powerpoint: Presentation,
  text: FileCodeCorner,
}

interface FileIconProps {
  name: string
  text?: boolean
}

export function FileIcon({ name, text }: FileIconProps) {
  const kind = fileKindOf(name, text)
  return (
    <Icon
      icon={kind ? icons[kind] : File}
      size="lg"
      className={kind ? 'text-ink-2' : 'text-ink-3'}
    />
  )
}
