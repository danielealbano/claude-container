import { Outlet } from '@tanstack/react-router'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { AvatarStack } from '@/components/AvatarStack'
import { BackLink } from '@/components/BackLink'
import { Icon } from '@/components/Icon'
import { NotFound } from '@/components/NotFound'
import { PageHeader } from '@/components/PageHeader'
import { TabLink } from '@/components/TabLink'
import { TabNav } from '@/components/TabNav'
import { Tag } from '@/components/Tag'
import { Text } from '@/components/Text'
import { Button } from '@/components/ui/button'
import { archivedSessions, isOwner } from '@/demo/selectors'
import { NewSessionDialog } from '@/features/project/NewSessionDialog'
import { useDemo } from '@/hooks/useDemo'

interface ProjectLayoutProps {
  projectId: string
}

export function ProjectLayout({ projectId }: ProjectLayoutProps) {
  const { t } = useTranslation()
  const { state } = useDemo()
  const [creating, setCreating] = useState(false)
  const project = state.projects.find((entry) => entry.id === projectId)
  if (!project) return <NotFound />
  const owner = project.members.find((member) => member.owner)
  const params = { projectId }
  return (
    <>
      <PageHeader
        back={<BackLink to="/projects">{t('nav.projects')}</BackLink>}
        title={project.name}
        meta={
          <>
            <AvatarStack
              label={t('projects.members')}
              names={project.members.map((member) => member.email)}
            />
            <Text as="span" size="small">
              {isOwner(state, projectId)
                ? t('projects.ownerYou')
                : t('projects.owner', { owner: owner?.email })}
            </Text>
            {state.quickProjectId === projectId && (
              <Tag>{t('projects.quickDefault')}</Tag>
            )}
          </>
        }
        actions={
          <Button variant="primary" onClick={() => setCreating(true)}>
            <Icon icon={Plus} />
            {t('sessions.new')}
          </Button>
        }
      />
      <TabNav label={t('project.tabs.label')}>
        <TabLink to="/projects/$projectId" params={params}>
          {t('project.tabs.sessions')}
        </TabLink>
        <TabLink to="/projects/$projectId/archived" params={params}>
          {t('project.tabs.archived', {
            count: archivedSessions(state, projectId).length,
          })}
        </TabLink>
        <TabLink to="/projects/$projectId/files" params={params}>
          {t('project.tabs.files')}
        </TabLink>
        <TabLink to="/projects/$projectId/tools" params={params}>
          {t('project.tabs.tools')}
        </TabLink>
        <TabLink to="/projects/$projectId/members" params={params}>
          {t('project.tabs.members')}
        </TabLink>
        <TabLink to="/projects/$projectId/settings" params={params}>
          {t('project.tabs.settings')}
        </TabLink>
      </TabNav>
      <Outlet />
      <NewSessionDialog
        project={project}
        open={creating}
        onOpenChange={setCreating}
      />
    </>
  )
}
