import { createFileRoute } from '@tanstack/react-router'

import type { FilePlace } from '@/demo/types'
import { FilesTab } from '@/features/project/FilesTab'
import { useProject } from '@/hooks/useProject'

interface FilesSearch {
  place?: FilePlace
  path?: string
}

export const Route = createFileRoute('/_app/projects/$projectId/files')({
  validateSearch: (search: Record<string, unknown>): FilesSearch => ({
    place: search.place === 'home' ? 'home' : undefined,
    path:
      typeof search.path === 'string' && search.path ? search.path : undefined,
  }),
  component: function FilesTabRoute() {
    const { projectId } = Route.useParams()
    const { place = 'project', path = '' } = Route.useSearch()
    const project = useProject(projectId)
    return project ? (
      <FilesTab project={project} place={place} path={path} />
    ) : null
  },
})
