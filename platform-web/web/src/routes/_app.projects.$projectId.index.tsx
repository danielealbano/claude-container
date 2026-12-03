import { createFileRoute } from '@tanstack/react-router'

import { SessionsTab } from '@/features/project/SessionsTab'
import { useProject } from '@/hooks/useProject'

export const Route = createFileRoute('/_app/projects/$projectId/')({
  component: function SessionsTabRoute() {
    const { projectId } = Route.useParams()
    const project = useProject(projectId)
    return project ? <SessionsTab project={project} /> : null
  },
})
