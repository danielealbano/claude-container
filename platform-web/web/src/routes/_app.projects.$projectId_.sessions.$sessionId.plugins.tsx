import { createFileRoute } from '@tanstack/react-router'

import { SessionPluginsTab } from '@/features/session/SessionPluginsTab'
import { useProject } from '@/hooks/useProject'
import { useSession } from '@/hooks/useSession'

export const Route = createFileRoute(
  '/_app/projects/$projectId_/sessions/$sessionId/plugins',
)({
  component: function SessionPluginsTabRoute() {
    const { projectId, sessionId } = Route.useParams()
    const project = useProject(projectId)
    const session = useSession(projectId, sessionId)
    return project && session ? <SessionPluginsTab session={session} /> : null
  },
})
