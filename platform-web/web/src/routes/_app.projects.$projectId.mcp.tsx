import { createFileRoute } from '@tanstack/react-router'

import { McpTab } from '@/features/project/McpTab'
import { useProject } from '@/hooks/useProject'

export const Route = createFileRoute('/_app/projects/$projectId/mcp')({
  component: function McpTabRoute() {
    const { projectId } = Route.useParams()
    const project = useProject(projectId)
    return project ? <McpTab project={project} /> : null
  },
})
