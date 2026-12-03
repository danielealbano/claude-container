import { createFileRoute } from '@tanstack/react-router'

import { TasksTab } from '@/features/session/TasksTab'
import { useProject } from '@/hooks/useProject'
import { useSession } from '@/hooks/useSession'

export const Route = createFileRoute(
  '/_app/projects/$projectId_/sessions/$sessionId/tasks',
)({
  component: function TasksTabRoute() {
    const { projectId, sessionId } = Route.useParams()
    const project = useProject(projectId)
    const session = useSession(projectId, sessionId)
    return project && session ? <TasksTab session={session} /> : null
  },
})
