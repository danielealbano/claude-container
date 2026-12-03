import { createFileRoute } from '@tanstack/react-router'

import { ProcessesTab } from '@/features/session/ProcessesTab'
import { useProject } from '@/hooks/useProject'
import { useSession } from '@/hooks/useSession'

export const Route = createFileRoute(
  '/_app/projects/$projectId_/sessions/$sessionId/processes',
)({
  component: function ProcessesTabRoute() {
    const { projectId, sessionId } = Route.useParams()
    const project = useProject(projectId)
    const session = useSession(projectId, sessionId)
    return project && session ? <ProcessesTab session={session} /> : null
  },
})
