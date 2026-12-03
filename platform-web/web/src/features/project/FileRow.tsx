import { Download, FileText, Folder } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Icon } from '@/components/Icon'
import { IconButton } from '@/components/IconButton'
import { Row } from '@/components/Row'
import { RowLink } from '@/components/RowLink'
import type { FileEntry, FilePlace } from '@/demo/types'
import { useAgo } from '@/hooks/useAgo'
import { useNotify } from '@/hooks/useNotify'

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
        search={{ place, path: [...path, entry.name].join('/') }}
        leading={<Icon icon={Folder} size="lg" className="text-ink-2" />}
        heading={t('files.folderName', { name: entry.name })}
        description={changed}
      />
    )
  }
  return (
    <Row
      leading={<Icon icon={FileText} size="lg" className="text-ink-3" />}
      title={entry.name}
      description={
        entry.size
          ? t('files.fileMeta', { size: entry.size, changed })
          : changed
      }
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
