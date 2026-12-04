import { useTranslation } from 'react-i18next'

import { Breadcrumbs } from '@/components/Breadcrumbs'
import { TextLink } from '@/components/TextLink'
import type { FilePlace, Project } from '@/demo/types'
import { filesSearch } from '@/features/project/filesSearch'

interface FilePathProps {
  project: Project
  place: FilePlace
  segments: string[]
  file?: string
  note?: string
}

export function FilePath({
  project,
  place,
  segments,
  file,
  note,
}: FilePathProps) {
  const { t } = useTranslation()
  return (
    <Breadcrumbs label={t('files.path')} current={file} note={note}>
      <TextLink
        to="/projects/$projectId/files"
        params={{ projectId: project.id }}
        search={filesSearch(place)}
        activeOptions={{ exact: true }}
      >
        {place === 'project' ? project.name : t('files.homeRoot')}
      </TextLink>
      {segments.map((segment, index) => (
        <TextLink
          key={segments.slice(0, index + 1).join('/')}
          to="/projects/$projectId/files"
          params={{ projectId: project.id }}
          search={filesSearch(place, segments.slice(0, index + 1))}
          activeOptions={{ exact: true }}
        >
          {segment}
        </TextLink>
      ))}
    </Breadcrumbs>
  )
}
