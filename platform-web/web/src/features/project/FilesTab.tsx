import { fileSourceOf } from '@/demo/files'
import { entriesAt } from '@/demo/selectors'
import type { FilePlace, Project } from '@/demo/types'
import { FileList } from '@/features/project/FileList'
import { OpenedFile } from '@/features/project/OpenedFile'
import { useDemo } from '@/hooks/useDemo'

interface FilesTabProps {
  project: Project
  place: FilePlace
  path: string
  file: string
}

export function FilesTab({ project, place, path, file }: FilesTabProps) {
  const { state } = useDemo()
  const segments = path.split('/').filter(Boolean)
  const root =
    place === 'project'
      ? (state.projectFiles[project.id] ?? [])
      : state.homeFiles
  const entries = entriesAt(root, segments)
  const opened = entries?.find(
    (entry) => entry.name === file && !entry.children,
  )
  const source = opened ? fileSourceOf(opened) : null
  if (opened && source) {
    return (
      <OpenedFile
        project={project}
        place={place}
        segments={segments}
        entry={opened}
        source={source}
      />
    )
  }
  return (
    <FileList
      project={project}
      place={place}
      segments={segments}
      entries={entries}
    />
  )
}
