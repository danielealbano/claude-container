import { createFileRoute } from '@tanstack/react-router'

import { SessionSkillsTab } from '@/features/session/SessionSkillsTab'
import { useProject } from '@/hooks/useProject'
import { useSession } from '@/hooks/useSession'

export const Route = createFileRoute(
  '/_app/projects/$projectId_/sessions/$sessionId/skills',
)({
  component: function SessionSkillsTabRoute() {
    const { projectId, sessionId } = Route.useParams()
    const project = useProject(projectId)
    const session = useSession(projectId, sessionId)
    return project && session ? <SessionSkillsTab session={session} /> : null
  },
})
