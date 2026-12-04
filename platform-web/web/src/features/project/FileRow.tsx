import { Download, Folder } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { FileIcon } from '@/components/FileIcon'
import { Icon } from '@/components/Icon'
import { IconButton } from '@/components/IconButton'
import { Row } from '@/components/Row'
import { RowLink } from '@/components/RowLink'
import type { FileEntry, FilePlace } from '@/demo/types'
import { filesSearch } from '@/features/project/filesSearch'
import { useAgo } from '@/hooks/useAgo'
import { useNotify } from '@/hooks/useNotify'
import { fileKindOf } from '@/lib/fileKinds'

interface FileRowProps {
  projectId: string
  place: FilePlace
  path: string[]
  entry: FileEntry
}

export function FileRow({ projectId, place, path, entry }: FileRowProps) {
  const { t } = useTranslation()
  const ago = useAgo()
  const notify = useNotify()
  const changed = t('files.changed', { when: ago(entry.changedAt) })
  if (entry.children) {
    return (
      <RowLink
        to="/projects/$projectId/files"
        params={{ projectId }}
        search={filesSearch(place, [...path, entry.name])}
        leading={<Icon icon={Folder} size="lg" className="text-ink-2" />}
        heading={t('files.folderName', { name: entry.name })}
        description={changed}
      />
    )
  }
  const description = entry.size
    ? t('files.fileMeta', { size: entry.size, changed })
    : changed
  if (entry.blob && fileKindOf(entry.name)) {
    return (
      <RowLink
        to="/projects/$projectId/files"
        params={{ projectId }}
        search={filesSearch(place, path, entry.name)}
        resetScroll={false}
        leading={<FileIcon name={entry.name} />}
        heading={entry.name}
        description={description}
      />
    )
  }
  return (
    <Row
      leading={<FileIcon name={entry.name} />}
      title={entry.name}
      description={description}
      trailing={
        <IconButton
          icon={Download}
          label={t('files.downloadNamed', { name: entry.name })}
          onClick={() => notify(t('files.downloading', { name: entry.name }))}
        />
      }
    />
  )
}
