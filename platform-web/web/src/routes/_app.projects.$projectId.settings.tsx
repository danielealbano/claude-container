import { createFileRoute } from '@tanstack/react-router'

import { SettingsTab } from '@/features/project/SettingsTab'
import { useProject } from '@/hooks/useProject'

export const Route = createFileRoute('/_app/projects/$projectId/settings')({
  component: function SettingsTabRoute() {
    const { projectId } = Route.useParams()
    const project = useProject(projectId)
    return project ? <SettingsTab project={project} /> : null
  },
})
