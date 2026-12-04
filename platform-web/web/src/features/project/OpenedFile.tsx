import { ArrowLeft, Download } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { ButtonLink } from '@/components/ButtonLink'
import { Cluster } from '@/components/Cluster'
import { FileView } from '@/components/FileView'
import { Icon } from '@/components/Icon'
import { OpenInTabButton } from '@/components/OpenInTabButton'
import { Panel } from '@/components/Panel'
import { Button } from '@/components/ui/button'
import { WideText } from '@/components/WideText'
import type { FileEntry, FilePlace, Project } from '@/demo/types'
import { FilePath } from '@/features/project/FilePath'
import { filesSearch } from '@/features/project/filesSearch'
import { useAgo } from '@/hooks/useAgo'
import { useNotify } from '@/hooks/useNotify'
import type { FileSource } from '@/lib/fileKinds'
import { officePageAddress } from '@/lib/office'
import { showAtTop } from '@/lib/refs'

interface OpenedFileProps {
  project: Project
  place: FilePlace
  segments: string[]
  entry: FileEntry
  source: FileSource
}

export function OpenedFile({
  project,
  place,
  segments,
  entry,
  source,
}: OpenedFileProps) {
  const { t } = useTranslation()
  const ago = useAgo()
  const notify = useNotify()
  const changed = t('files.changed', { when: ago(entry.changedAt) })
  return (
    <Panel
      ref={showAtTop}
      className="scroll-mt-4"
      title={t('files.title')}
      action={
        <Cluster gap="sm">
          <ButtonLink
            size="sm"
            to="/projects/$projectId/files"
            params={{ projectId: project.id }}
            search={filesSearch(place, segments)}
            activeOptions={{ exact: true }}
          >
            <Icon icon={ArrowLeft} />
            <WideText>{t('files.back')}</WideText>
          </ButtonLink>
          <Button
            size="sm"
            onClick={() => notify(t('files.downloading', { name: entry.name }))}
          >
            <Icon icon={Download} />
            <WideText>
              {t('files.downloadNamed', { name: entry.name })}
            </WideText>
          </Button>
          {'address' in source && (
            <OpenInTabButton href={officePageAddress(source.address)} />
          )}
        </Cluster>
      }
    >
      <FilePath
        project={project}
        place={place}
        segments={segments}
        file={entry.name}
        note={
          entry.size
            ? t('files.fileMeta', { size: entry.size, changed })
            : changed
        }
      />
      <FileView source={source} name={entry.name} />
    </Panel>
  )
}
