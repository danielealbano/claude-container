import { Folder } from 'lucide-react'

import { SidebarGroup } from '@/components/SidebarGroup'
import { SidebarLink } from '@/components/SidebarLink'
import { StatusDot } from '@/components/StatusDot'
import { needsYou } from '@/demo/selectors'
import type { Project } from '@/demo/types'
import { useDemo } from '@/hooks/useDemo'

interface ProjectLinksProps {
  title: string
  projects: Project[]
}

export function ProjectLinks({ title, projects }: ProjectLinksProps) {
  const { state } = useDemo()
  if (projects.length === 0) return null
  return (
    <SidebarGroup title={title}>
      {projects.map((project) => (
        <SidebarLink
          key={project.id}
          icon={Folder}
          to="/projects/$projectId"
          params={{ projectId: project.id }}
          trailing={
            needsYou(state, project.id) && <StatusDot tone="attention" />
          }
        >
          {project.name}
        </SidebarLink>
      ))}
    </SidebarGroup>
  )
}
