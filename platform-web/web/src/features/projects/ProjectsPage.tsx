import { Plus } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { ButtonLink } from '@/components/ButtonLink'
import { DataState } from '@/components/DataState'
import { Icon } from '@/components/Icon'
import { PageHeader } from '@/components/PageHeader'
import { Panel } from '@/components/Panel'
import { RowList } from '@/components/RowList'
import { ownedFirst } from '@/demo/selectors'
import { NeedsYouPanel } from '@/features/projects/NeedsYouPanel'
import { ProjectRow } from '@/features/projects/ProjectRow'
import { useDemo } from '@/hooks/useDemo'

export function ProjectsPage() {
  const { t } = useTranslation()
  const { state } = useDemo()
  const projects = ownedFirst(state)
  return (
    <>
      <PageHeader
        title={t('projects.title')}
        description={t('projects.description')}
        actions={
          <ButtonLink to="/projects/new" variant="primary">
            <Icon icon={Plus} />
            {t('projects.new')}
          </ButtonLink>
        }
      />
      <NeedsYouPanel />
      <Panel title={t('projects.yours')} gap="none">
        <DataState
          empty={projects.length === 0 ? t('projects.empty') : undefined}
        >
          <RowList>
            {projects.map((project) => (
              <ProjectRow key={project.id} project={project} />
            ))}
          </RowList>
        </DataState>
      </Panel>
    </>
  )
}
