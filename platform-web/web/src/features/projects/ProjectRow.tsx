import { Folder } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Icon } from '@/components/Icon'
import { RowLink } from '@/components/RowLink'
import { SessionStateBadge } from '@/components/SessionStateBadge'
import { Tag } from '@/components/Tag'
import { activeSessions, isOwner } from '@/demo/selectors'
import type { Project, SessionState } from '@/demo/types'
import { useDemo } from '@/hooks/useDemo'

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
  const quick = state.quickProjectId === project.id
  return (
    <RowLink
      to="/projects/$projectId"
      params={{ projectId: project.id }}
      leading={<Icon icon={Folder} size="lg" className="text-ink-2" />}
      heading={project.name}
      description={t('projects.meta', {
        owner: isOwner(state, project.id)
          ? t('projects.ownerYou')
          : t('projects.owner', { owner: owner?.email }),
        members: t('project.members', { count: project.members.length }),
        sessions: t('projects.sessions', { count: sessions.length }),
      })}
      meta={
        (states.length > 0 || quick) && (
          <>
            {states.map((shown) => (
              <SessionStateBadge key={shown} state={shown} />
            ))}
            {quick && <Tag>{t('projects.quickDefault')}</Tag>}
          </>
        )
      }
    />
  )
}
