import { DataState } from '@/components/DataState'
import { Panel } from '@/components/Panel'
import { RowList } from '@/components/RowList'
import type { Project } from '@/demo/types'
import { ProjectRow } from '@/features/projects/ProjectRow'

interface ProjectListProps {
  title: string
  projects: Project[]
  empty: string
}

export function ProjectList({ title, projects, empty }: ProjectListProps) {
  return (
    <Panel title={title} gap="none">
      <DataState empty={projects.length === 0 ? empty : undefined}>
        <RowList>
          {projects.map((project) => (
            <ProjectRow key={project.id} project={project} />
          ))}
        </RowList>
      </DataState>
    </Panel>
  )
}
