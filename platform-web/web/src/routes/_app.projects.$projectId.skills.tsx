import { createFileRoute } from '@tanstack/react-router'

import { SkillsTab } from '@/features/project/SkillsTab'
import { useProject } from '@/hooks/useProject'

export const Route = createFileRoute('/_app/projects/$projectId/skills')({
  component: function SkillsTabRoute() {
    const { projectId } = Route.useParams()
    const project = useProject(projectId)
    return project ? <SkillsTab project={project} /> : null
  },
})
