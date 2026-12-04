import {
  File,
  FileCode,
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
}

interface FileIconProps {
  name: string
}

export function FileIcon({ name }: FileIconProps) {
  const kind = fileKindOf(name)
  return (
    <Icon
      icon={kind ? icons[kind] : File}
      size="lg"
      className={kind ? 'text-ink-2' : 'text-ink-3'}
    />
  )
}
