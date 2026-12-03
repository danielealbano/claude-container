import { createFileRoute } from '@tanstack/react-router'

import { MembersTab } from '@/features/project/MembersTab'
import { useProject } from '@/hooks/useProject'

export const Route = createFileRoute('/_app/projects/$projectId/members')({
  component: function MembersTabRoute() {
    const { projectId } = Route.useParams()
    const project = useProject(projectId)
    return project ? <MembersTab project={project} /> : null
  },
})
