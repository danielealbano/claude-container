import { useNavigate } from '@tanstack/react-router'
import { Download, FolderUp, Upload as UploadIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Cluster } from '@/components/Cluster'
import { DataState } from '@/components/DataState'
import { FileDrop } from '@/components/FileDrop'
import { Icon } from '@/components/Icon'
import { Panel } from '@/components/Panel'
import { RowList } from '@/components/RowList'
import { SegmentedControl } from '@/components/SegmentedControl'
import { Text } from '@/components/Text'
import { Button } from '@/components/ui/button'
import { UploadButton } from '@/components/UploadButton'
import { WideText } from '@/components/WideText'
import { entriesOfUploads } from '@/demo/files'
import { demoNow } from '@/demo/time'
import type { FileEntry, FilePlace, Project } from '@/demo/types'
import { FilePath } from '@/features/project/FilePath'
import { FileRow } from '@/features/project/FileRow'
import { filesSearch } from '@/features/project/filesSearch'
import { useDemo } from '@/hooks/useDemo'
import { useNotify } from '@/hooks/useNotify'
import { canPickFolders, type Upload } from '@/lib/uploads'

interface FileListProps {
  project: Project
  place: FilePlace
  segments: string[]
  entries: FileEntry[] | undefined
}

export function FileList({ project, place, segments, entries }: FileListProps) {
  const { t } = useTranslation()
  const { dispatch } = useDemo()
  const notify = useNotify()
  const navigate = useNavigate()
  const rootName = place === 'project' ? project.name : t('files.homeRoot')
  const folderName = segments.at(-1) ?? rootName

  function addUploads(uploads: Upload[]) {
    if (!entries || uploads.length === 0) return
    void entriesOfUploads(uploads, demoNow).then((added) => {
      dispatch({
        type: 'addFiles',
        place,
        projectId: project.id,
        path: segments,
        entries: added,
      })
      const files = uploads.filter((upload) => upload.file).length
      notify(
        files > 0 ? t('files.added', { count: files }) : t('files.folderAdded'),
      )
    })
  }

  return (
    <FileDrop
      onUploads={addUploads}
      onError={() => notify(t('files.uploadFailed'))}
    >
      <Panel
        title={t('files.title')}
        action={
          <Cluster gap="sm">
            {entries && (
              <UploadButton
                variant="primary"
                icon={UploadIcon}
                label={t('files.upload')}
                onUploads={addUploads}
              />
            )}
            {entries && canPickFolders && (
              <UploadButton
                icon={FolderUp}
                label={t('files.uploadFolder')}
                folders
                compact
                onUploads={addUploads}
              />
            )}
            <Button
              size="sm"
              onClick={() =>
                notify(t('files.downloading', { name: folderName }))
              }
            >
              <Icon icon={Download} />
              <WideText>{t('files.downloadFolder')}</WideText>
            </Button>
          </Cluster>
        }
      >
        <SegmentedControl
          label={t('files.place')}
          value={place}
          onValueChange={(next) =>
            void navigate({
              to: '/projects/$projectId/files',
              params: { projectId: project.id },
              search: filesSearch(next),
            })
          }
          segments={[
            { value: 'project', label: t('files.project') },
            { value: 'home', label: t('files.home') },
          ]}
        />
        <FilePath project={project} place={place} segments={segments} />
        {entries ? (
          <DataState
            empty={entries.length === 0 ? t('files.empty') : undefined}
          >
            <RowList>
              {entries.map((entry) => (
                <FileRow
                  key={entry.id}
                  projectId={project.id}
                  place={place}
                  path={segments}
                  entry={entry}
                />
              ))}
            </RowList>
          </DataState>
        ) : (
          <Text>{t('files.missing')}</Text>
        )}
      </Panel>
    </FileDrop>
  )
}
