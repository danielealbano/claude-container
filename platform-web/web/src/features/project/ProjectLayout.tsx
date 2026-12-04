import { Outlet } from '@tanstack/react-router'
import {
  Archive,
  Folder,
  Plug,
  Plus,
  Puzzle,
  Settings,
  Share2,
  Sparkles,
  SquareTerminal,
  Users,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { BackLink } from '@/components/BackLink'
import { ButtonLink } from '@/components/ButtonLink'
import { Icon } from '@/components/Icon'
import { NotFound } from '@/components/NotFound'
import { PageHeader } from '@/components/PageHeader'
import { QuickMark } from '@/components/QuickMark'
import { Stat } from '@/components/Stat'
import { StatList } from '@/components/StatList'
import { TabLink } from '@/components/TabLink'
import { TabNav } from '@/components/TabNav'
import { archivedSessions, isOwner } from '@/demo/selectors'
import { useDemo } from '@/hooks/useDemo'
import { useProject } from '@/hooks/useProject'
import { iconOf } from '@/lib/iconSet'

interface ProjectLayoutProps {
  projectId: string
}

export function ProjectLayout({ projectId }: ProjectLayoutProps) {
  const { t } = useTranslation()
  const { state } = useDemo()
  const project = useProject(projectId)
  if (!project) return <NotFound />
  const owner = project.members.find((member) => member.owner)
  const params = { projectId }
  return (
    <>
      <PageHeader
        back={<BackLink to="/projects">{t('nav.projects')}</BackLink>}
        icon={iconOf(project.icon)}
        title={project.name}
        titleAction={
          state.quickProjectId === projectId && (
            <QuickMark label={t('projects.quickDefault')} />
          )
        }
        meta={
          <StatList>
            {!isOwner(state, projectId) && (
              <Stat icon={Share2} label={t('projects.sharedBy')}>
                {owner?.email}
              </Stat>
            )}
            <Stat icon={Users} label={t('projects.membersLabel')}>
              {project.members.length}
            </Stat>
          </StatList>
        }
        actions={
          <ButtonLink
            to="/projects/$projectId/new-session"
            params={params}
            variant="primary"
          >
            <Icon icon={Plus} />
            {t('sessions.new')}
          </ButtonLink>
        }
      />
      <TabNav label={t('project.tabs.label')}>
        <TabLink to="/projects/$projectId" params={params}>
          <Icon icon={SquareTerminal} size="sm" />
          {t('project.tabs.sessions')}
        </TabLink>
        <TabLink to="/projects/$projectId/archived" params={params}>
          <Icon icon={Archive} size="sm" />
          {t('project.tabs.archived', {
            count: archivedSessions(state, projectId).length,
          })}
        </TabLink>
        <TabLink to="/projects/$projectId/files" params={params}>
          <Icon icon={Folder} size="sm" />
          {t('project.tabs.files')}
        </TabLink>
        <TabLink to="/projects/$projectId/mcp" params={params}>
          <Icon icon={Plug} size="sm" />
          {t('tools.mcp')}
        </TabLink>
        <TabLink to="/projects/$projectId/plugins" params={params}>
          <Icon icon={Puzzle} size="sm" />
          {t('tools.plugins')}
        </TabLink>
        <TabLink to="/projects/$projectId/skills" params={params}>
          <Icon icon={Sparkles} size="sm" />
          {t('tools.skills')}
        </TabLink>
        <TabLink to="/projects/$projectId/members" params={params}>
          <Icon icon={Users} size="sm" />
          {t('project.tabs.members')}
        </TabLink>
        <TabLink to="/projects/$projectId/settings" params={params}>
          <Icon icon={Settings} size="sm" />
          {t('project.tabs.settings')}
        </TabLink>
      </TabNav>
      <Outlet />
    </>
  )
}
