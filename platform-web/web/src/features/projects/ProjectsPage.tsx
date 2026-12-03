import { Plus } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Icon } from '@/components/Icon'
import { PageHeader } from '@/components/PageHeader'
import { Button } from '@/components/ui/button'
import { isOwner } from '@/demo/selectors'
import { NeedsYouPanel } from '@/features/projects/NeedsYouPanel'
import { NewProjectDialog } from '@/features/projects/NewProjectDialog'
import { ProjectList } from '@/features/projects/ProjectList'
import { useDemo } from '@/hooks/useDemo'

export function ProjectsPage() {
  const { t } = useTranslation()
  const { state } = useDemo()
  const [creating, setCreating] = useState(false)
  const yours = state.projects.filter((project) => isOwner(state, project.id))
  const shared = state.projects.filter((project) => !isOwner(state, project.id))
  return (
    <>
      <PageHeader
        title={t('projects.title')}
        description={t('projects.description')}
        actions={
          <Button variant="primary" onClick={() => setCreating(true)}>
            <Icon icon={Plus} />
            {t('projects.new')}
          </Button>
        }
      />
      <NeedsYouPanel />
      <ProjectList
        title={t('projects.yours')}
        projects={yours}
        empty={t('projects.yoursEmpty')}
      />
      <ProjectList
        title={t('projects.shared')}
        projects={shared}
        empty={t('projects.sharedEmpty')}
      />
      <NewProjectDialog open={creating} onOpenChange={setCreating} />
    </>
  )
}
