import { createFileRoute } from '@tanstack/react-router'

import { SessionPage } from '@/features/session/SessionPage'

export const Route = createFileRoute(
  '/_app/projects/$projectId_/sessions/$sessionId',
)({
  component: function SessionRoute() {
    const { projectId, sessionId } = Route.useParams()
    return <SessionPage projectId={projectId} sessionId={sessionId} />
  },
})
