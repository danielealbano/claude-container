import { createFileRoute } from '@tanstack/react-router'

import { ArchivedTab } from '@/features/project/ArchivedTab'
import { useProject } from '@/hooks/useProject'

export const Route = createFileRoute('/_app/projects/$projectId/archived')({
  component: function ArchivedTabRoute() {
    const { projectId } = Route.useParams()
    const project = useProject(projectId)
    return project ? <ArchivedTab project={project} /> : null
  },
})
