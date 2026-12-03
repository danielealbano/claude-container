import { createFileRoute } from '@tanstack/react-router'

import { ClaudeTab } from '@/features/session/ClaudeTab'
import { useProject } from '@/hooks/useProject'
import { useSession } from '@/hooks/useSession'

export const Route = createFileRoute(
  '/_app/projects/$projectId_/sessions/$sessionId/',
)({
  component: function ClaudeTabRoute() {
    const { projectId, sessionId } = Route.useParams()
    const project = useProject(projectId)
    const session = useSession(projectId, sessionId)
    return project && session ? (
      <ClaudeTab project={project} session={session} />
    ) : null
  },
})
