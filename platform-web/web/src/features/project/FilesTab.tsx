import { useNavigate } from '@tanstack/react-router'
import { Download } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Breadcrumbs } from '@/components/Breadcrumbs'
import { DataState } from '@/components/DataState'
import { DropZone } from '@/components/DropZone'
import { Icon } from '@/components/Icon'
import { Panel } from '@/components/Panel'
import { RowList } from '@/components/RowList'
import { SegmentedControl } from '@/components/SegmentedControl'
import { Text } from '@/components/Text'
import { TextLink } from '@/components/TextLink'
import { Button } from '@/components/ui/button'
import { entriesAt } from '@/demo/selectors'
import { demoNow } from '@/demo/time'
import type { FilePlace, Project } from '@/demo/types'
import { FileRow } from '@/features/project/FileRow'
import { useDemo } from '@/hooks/useDemo'
import { useNotify } from '@/hooks/useNotify'
import { formatBytes } from '@/lib/format'
import { uniqueSlug } from '@/lib/slug'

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

  function addFiles(files: File[]) {
    if (!entries || files.length === 0) return
    const taken = entries.map((entry) => entry.id)
    const added = files.map((file) => {
      const id = uniqueSlug(`${path}-${file.name}`, taken)
      taken.push(id)
      return {
        id,
        name: file.name,
        size: formatBytes(file.size),
        changedAt: demoNow,
      }
    })
    dispatch({
      type: 'addFiles',
      place,
      projectId: project.id,
      path: segments,
      files: added,
    })
    notify(t('files.added', { count: added.length }))
  }

  return (
    <Panel
      title={t('files.title')}
      description={t('files.note')}
      action={
        <Button
          size="sm"
          onClick={() => notify(t('files.downloading', { name: folderName }))}
        >
          <Icon icon={Download} />
          {t('files.downloadFolder')}
        </Button>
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
        <>
          <DropZone label={t('files.drop')} onFiles={addFiles} />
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
        </>
      ) : (
        <Text>{t('files.missing')}</Text>
      )}
    </Panel>
  )
}
