import { createFileRoute } from '@tanstack/react-router'

import { ShellTab } from '@/features/session/ShellTab'
import { useProject } from '@/hooks/useProject'
import { useSession } from '@/hooks/useSession'

export const Route = createFileRoute(
  '/_app/projects/$projectId_/sessions/$sessionId/terminal',
)({
  component: function ShellTabRoute() {
    const { projectId, sessionId } = Route.useParams()
    const project = useProject(projectId)
    const session = useSession(projectId, sessionId)
    return project && session ? <ShellTab session={session} /> : null
  },
})
