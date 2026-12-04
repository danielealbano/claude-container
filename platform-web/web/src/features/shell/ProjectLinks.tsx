import { Plus } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { ButtonLink } from '@/components/ButtonLink'
import { Icon } from '@/components/Icon'
import { QuickMark } from '@/components/QuickMark'
import { SharedMark } from '@/components/SharedMark'
import { SidebarGroup } from '@/components/SidebarGroup'
import { SidebarLink } from '@/components/SidebarLink'
import { StatusDot } from '@/components/StatusDot'
import { isOwner, needsYou, ownedFirst } from '@/demo/selectors'
import { useDemo } from '@/hooks/useDemo'
import { iconOf } from '@/lib/iconSet'

export function ProjectLinks() {
  const { t } = useTranslation()
  const { state } = useDemo()
  return (
    <SidebarGroup
      title={t('nav.yours')}
      action={
        <ButtonLink
          to="/projects/new"
          variant="ghost"
          size="iconSm"
          aria-label={t('projects.new')}
        >
          <Icon icon={Plus} />
        </ButtonLink>
      }
    >
      {ownedFirst(state).map((project) => (
        <SidebarLink
          key={project.id}
          icon={iconOf(project.icon)}
          to="/projects/$projectId"
          params={{ projectId: project.id }}
          trailing={
            <>
              {state.quickProjectId === project.id && (
                <QuickMark label={t('projects.quickDefault')} />
              )}
              {!isOwner(state, project.id) && (
                <SharedMark label={t('projects.shared')} />
              )}
              {needsYou(state, project.id) && (
                <StatusDot tone="attention" label={t('needsYou.title')} />
              )}
            </>
          }
        >
          {project.name}
        </SidebarLink>
      ))}
    </SidebarGroup>
  )
}
