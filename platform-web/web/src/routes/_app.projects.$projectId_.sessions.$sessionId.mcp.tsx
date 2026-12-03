import { createFileRoute } from '@tanstack/react-router'

import { SessionMcpTab } from '@/features/session/SessionMcpTab'
import { useProject } from '@/hooks/useProject'
import { useSession } from '@/hooks/useSession'

export const Route = createFileRoute(
  '/_app/projects/$projectId_/sessions/$sessionId/mcp',
)({
  component: function SessionMcpTabRoute() {
    const { projectId, sessionId } = Route.useParams()
    const project = useProject(projectId)
    const session = useSession(projectId, sessionId)
    return project && session ? <SessionMcpTab session={session} /> : null
  },
})
