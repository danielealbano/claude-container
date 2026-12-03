import { createFileRoute } from '@tanstack/react-router'

import { ProjectLayout } from '@/features/project/ProjectLayout'

export const Route = createFileRoute('/_app/projects/$projectId')({
  component: function ProjectRoute() {
    const { projectId } = Route.useParams()
    return <ProjectLayout projectId={projectId} />
  },
})
