import { Outlet } from '@tanstack/react-router'
import {
  Activity,
  Bot,
  Cpu,
  Pencil,
  Play,
  Plug,
  Puzzle,
  RotateCw,
  Sparkles,
  Square,
  SquareTerminal,
} from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { BackLink } from '@/components/BackLink'
import { CompactHeader } from '@/components/CompactHeader'
import { Icon } from '@/components/Icon'
import { IconButton } from '@/components/IconButton'
import { NotFound } from '@/components/NotFound'
import { SessionStateBadge } from '@/components/SessionStateBadge'
import { StatusDot } from '@/components/StatusDot'
import { TabLink } from '@/components/TabLink'
import { TabNav } from '@/components/TabNav'
import { Text } from '@/components/Text'
import { Button } from '@/components/ui/button'
import { countProcesses, tasksOf } from '@/demo/selectors'
import { AccountLabel } from '@/features/project/AccountLabel'
import { RenameSessionForm } from '@/features/session/RenameSessionForm'
import { SessionMeters } from '@/features/session/SessionMeters'
import { useDemo } from '@/hooks/useDemo'
import { useProject } from '@/hooks/useProject'
import { useSession } from '@/hooks/useSession'

interface SessionLayoutProps {
  projectId: string
  sessionId: string
}

export function SessionLayout({ projectId, sessionId }: SessionLayoutProps) {
  const { t } = useTranslation()
  const { state, dispatch } = useDemo()
  const [renaming, setRenaming] = useState(false)
  const project = useProject(projectId)
  const session = useSession(projectId, sessionId)
  if (!project || !session) return <NotFound />

  const params = { projectId, sessionId }
  const asked = state.linkRequests.some(
    (request) => request.sessionId === session.id,
  )

  return (
    <>
      <CompactHeader
        back={
          <BackLink to="/projects/$projectId" params={{ projectId }}>
            {project.name}
          </BackLink>
        }
        title={session.name}
        titleAction={
          <IconButton
            icon={Pencil}
            label={t('session.rename')}
            onClick={() => setRenaming(true)}
          />
        }
        editor={
          renaming && (
            <RenameSessionForm
              session={session}
              onDone={() => setRenaming(false)}
            />
          )
        }
        meta={
          <>
            <SessionStateBadge state={session.state} />
            <Text as="span" size="small">
              {session.folder}
            </Text>
            <AccountLabel accountId={session.accountId} />
          </>
        }
        actions={
          session.state === 'stopped' ? (
            <Button
              size="sm"
              variant="primary"
              onClick={() =>
                dispatch({ type: 'resumeSession', sessionId: session.id })
              }
            >
              <Icon icon={Play} />
              {t('session.resume')}
            </Button>
          ) : (
            <>
              <Button
                size="sm"
                onClick={() =>
                  dispatch({ type: 'restartSession', sessionId: session.id })
                }
              >
                <Icon icon={RotateCw} />
                {t('session.restart')}
              </Button>
              <Button
                size="sm"
                variant="danger"
                onClick={() =>
                  dispatch({ type: 'stopSession', sessionId: session.id })
                }
              >
                <Icon icon={Square} />
                {t('session.stop')}
              </Button>
            </>
          )
        }
      >
        <SessionMeters project={project} session={session} />
      </CompactHeader>
      <TabNav label={t('session.tabs.label')}>
        <TabLink to="/projects/$projectId/sessions/$sessionId" params={params}>
          <Icon icon={Bot} size="sm" />
          {t('session.tabs.claude')}
        </TabLink>
        <TabLink
          to="/projects/$projectId/sessions/$sessionId/terminal"
          params={params}
        >
          <Icon icon={SquareTerminal} size="sm" />
          {t('session.tabs.terminal')}
        </TabLink>
        <TabLink
          to="/projects/$projectId/sessions/$sessionId/tasks"
          params={params}
        >
          <Icon icon={Activity} size="sm" />
          {t('session.tabs.tasks', { count: tasksOf(session).length })}
        </TabLink>
        <TabLink
          to="/projects/$projectId/sessions/$sessionId/processes"
          params={params}
        >
          <Icon icon={Cpu} size="sm" />
          {t('session.tabs.processes', {
            count: countProcesses(session.processes),
          })}
        </TabLink>
        <TabLink
          to="/projects/$projectId/sessions/$sessionId/mcp"
          params={params}
        >
          <Icon icon={Plug} size="sm" />
          {t('tools.mcp')}
          {asked && (
            <StatusDot tone="attention" label={t('session.tabs.signInAsked')} />
          )}
        </TabLink>
        <TabLink
          to="/projects/$projectId/sessions/$sessionId/plugins"
          params={params}
        >
          <Icon icon={Puzzle} size="sm" />
          {t('tools.plugins')}
        </TabLink>
        <TabLink
          to="/projects/$projectId/sessions/$sessionId/skills"
          params={params}
        >
          <Icon icon={Sparkles} size="sm" />
          {t('tools.skills')}
        </TabLink>
      </TabNav>
      <Outlet />
    </>
  )
}
