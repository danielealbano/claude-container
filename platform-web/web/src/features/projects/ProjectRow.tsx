import { Share2, SquareTerminal, Users } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Icon } from '@/components/Icon'
import { QuickMark } from '@/components/QuickMark'
import { RowLink } from '@/components/RowLink'
import { SessionStateBadge } from '@/components/SessionStateBadge'
import { Stat } from '@/components/Stat'
import { StatList } from '@/components/StatList'
import { activeSessions, isOwner } from '@/demo/selectors'
import type { Project, SessionState } from '@/demo/types'
import { useDemo } from '@/hooks/useDemo'
import { iconOf } from '@/lib/iconSet'

const shownStates: SessionState[] = ['needsYou', 'working']

interface ProjectRowProps {
  project: Project
}

export function ProjectRow({ project }: ProjectRowProps) {
  const { t } = useTranslation()
  const { state } = useDemo()
  const sessions = activeSessions(state, project.id)
  const owner = project.members.find((member) => member.owner)
  const states = shownStates.filter((shown) =>
    sessions.some((session) => session.state === shown),
  )
  return (
    <RowLink
      to="/projects/$projectId"
      params={{ projectId: project.id }}
      leading={
        <Icon icon={iconOf(project.icon)} size="lg" className="text-ink-2" />
      }
      heading={project.name}
      mark={
        state.quickProjectId === project.id && (
          <QuickMark label={t('projects.quickDefault')} />
        )
      }
      description={
        <StatList>
          {!isOwner(state, project.id) && (
            <Stat icon={Share2} label={t('projects.sharedBy')}>
              {owner?.email}
            </Stat>
          )}
          <Stat icon={Users} label={t('projects.membersLabel')}>
            {project.members.length}
          </Stat>
          <Stat icon={SquareTerminal} label={t('projects.sessionsLabel')}>
            {sessions.length}
          </Stat>
        </StatList>
      }
      meta={
        states.length > 0 &&
        states.map((shown) => <SessionStateBadge key={shown} state={shown} />)
      }
    />
  )
}
