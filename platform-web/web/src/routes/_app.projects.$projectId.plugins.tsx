import { createFileRoute } from '@tanstack/react-router'

import { PluginsTab } from '@/features/project/PluginsTab'
import { useProject } from '@/hooks/useProject'

export const Route = createFileRoute('/_app/projects/$projectId/plugins')({
  component: function PluginsTabRoute() {
    const { projectId } = Route.useParams()
    const project = useProject(projectId)
    return project ? <PluginsTab project={project} /> : null
  },
})
