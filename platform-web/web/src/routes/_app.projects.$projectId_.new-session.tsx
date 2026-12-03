import { createFileRoute } from '@tanstack/react-router'

import { NewSessionPage } from '@/features/project/NewSessionPage'

export const Route = createFileRoute('/_app/projects/$projectId_/new-session')({
  component: function NewSessionRoute() {
    const { projectId } = Route.useParams()
    return <NewSessionPage projectId={projectId} />
  },
})
