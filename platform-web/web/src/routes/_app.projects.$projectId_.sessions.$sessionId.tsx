import { createFileRoute } from '@tanstack/react-router'

import { SessionLayout } from '@/features/session/SessionLayout'

export const Route = createFileRoute(
  '/_app/projects/$projectId_/sessions/$sessionId',
)({
  component: function SessionRoute() {
    const { projectId, sessionId } = Route.useParams()
    return <SessionLayout projectId={projectId} sessionId={sessionId} />
  },
})
