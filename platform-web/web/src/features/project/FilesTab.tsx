import { entriesAt } from '@/demo/selectors'
import type { FilePlace, Project } from '@/demo/types'
import { FileList } from '@/features/project/FileList'
import { OpenedFile } from '@/features/project/OpenedFile'
import { useDemo } from '@/hooks/useDemo'
import { fileKindOf } from '@/lib/fileKinds'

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
  const kind = opened ? fileKindOf(opened.name) : null
  if (opened?.blob && kind) {
    return (
      <OpenedFile
        project={project}
        place={place}
        segments={segments}
        entry={opened}
        file={opened.blob}
        kind={kind}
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
