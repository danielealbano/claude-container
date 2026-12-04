import { useNavigate } from '@tanstack/react-router'
import { Download, FolderUp, Upload as UploadIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Breadcrumbs } from '@/components/Breadcrumbs'
import { Cluster } from '@/components/Cluster'
import { DataState } from '@/components/DataState'
import { FileDrop } from '@/components/FileDrop'
import { Icon } from '@/components/Icon'
import { Panel } from '@/components/Panel'
import { RowList } from '@/components/RowList'
import { SegmentedControl } from '@/components/SegmentedControl'
import { Text } from '@/components/Text'
import { TextLink } from '@/components/TextLink'
import { Button } from '@/components/ui/button'
import { UploadButton } from '@/components/UploadButton'
import { WideText } from '@/components/WideText'
import { entriesOfUploads } from '@/demo/files'
import { entriesAt } from '@/demo/selectors'
import { demoNow } from '@/demo/time'
import type { FilePlace, Project } from '@/demo/types'
import { FileRow } from '@/features/project/FileRow'
import { useDemo } from '@/hooks/useDemo'
import { useNotify } from '@/hooks/useNotify'
import { canPickFolders, type Upload } from '@/lib/uploads'

interface FilesTabProps {
  project: Project
  place: FilePlace
  path: string
}

export function FilesTab({ project, place, path }: FilesTabProps) {
  const { t } = useTranslation()
  const { state, dispatch } = useDemo()
  const navigate = useNavigate()
  const notify = useNotify()
  const segments = path.split('/').filter(Boolean)
  const root =
    place === 'project'
      ? (state.projectFiles[project.id] ?? [])
      : state.homeFiles
  const entries = entriesAt(root, segments)
  const rootName = place === 'project' ? project.name : t('files.homeRoot')
  const folderName = segments.at(-1) ?? rootName

  function addUploads(uploads: Upload[]) {
    if (!entries || uploads.length === 0) return
    dispatch({
      type: 'addFiles',
      place,
      projectId: project.id,
      path: segments,
      entries: entriesOfUploads(uploads, demoNow),
    })
    const files = uploads.filter((upload) => upload.file).length
    notify(
      files > 0 ? t('files.added', { count: files }) : t('files.folderAdded'),
    )
  }

  return (
    <FileDrop
      onUploads={addUploads}
      onError={() => notify(t('files.uploadFailed'))}
    >
      <Panel
        title={t('files.title')}
        description={t('files.note')}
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
              search: { place: next },
            })
          }
          segments={[
            { value: 'project', label: t('files.project') },
            { value: 'home', label: t('files.home') },
          ]}
        />
        <Breadcrumbs label={t('files.path')}>
          <TextLink
            to="/projects/$projectId/files"
            params={{ projectId: project.id }}
            search={{ place }}
          >
            {rootName}
          </TextLink>
          {segments.map((segment, index) => (
            <TextLink
              key={segments.slice(0, index + 1).join('/')}
              to="/projects/$projectId/files"
              params={{ projectId: project.id }}
              search={{ place, path: segments.slice(0, index + 1).join('/') }}
            >
              {segment}
            </TextLink>
          ))}
        </Breadcrumbs>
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
