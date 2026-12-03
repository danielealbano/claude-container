import { createFileRoute } from '@tanstack/react-router'

import { ToolsTab } from '@/features/project/ToolsTab'
import { useProject } from '@/hooks/useProject'

export const Route = createFileRoute('/_app/projects/$projectId/tools')({
  component: function ToolsTabRoute() {
    const { projectId } = Route.useParams()
    const project = useProject(projectId)
    return project ? <ToolsTab project={project} /> : null
  },
})
