import { useTranslation } from 'react-i18next'

import { BackLink } from '@/components/BackLink'
import { NotFound } from '@/components/NotFound'
import { PageHeader } from '@/components/PageHeader'
import { Panel } from '@/components/Panel'
import { NewSessionForm } from '@/features/project/NewSessionForm'
import { useProject } from '@/hooks/useProject'

interface NewSessionPageProps {
  projectId: string
}

export function NewSessionPage({ projectId }: NewSessionPageProps) {
  const { t } = useTranslation()
  const project = useProject(projectId)
  if (!project) return <NotFound />
  return (
    <>
      <PageHeader
        back={
          <BackLink to="/projects/$projectId" params={{ projectId }}>
            {project.name}
          </BackLink>
        }
        title={t('newSession.title')}
        description={t('newSession.description')}
      />
      <Panel className="max-w-2xl">
        <NewSessionForm project={project} />
      </Panel>
    </>
  )
}
