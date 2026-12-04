import {
  File,
  FileCode,
  FileText,
  FileType,
  type LucideIcon,
} from 'lucide-react'

import { Icon } from '@/components/Icon'
import { type FileKind, fileKindOf } from '@/lib/fileKinds'

const icons: Record<FileKind, LucideIcon> = {
  pdf: FileText,
  markdown: FileType,
  html: FileCode,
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
