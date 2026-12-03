import { ExternalLink, Pencil, Play, RotateCw, Square } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { BackLink } from '@/components/BackLink'
import { Icon } from '@/components/Icon'
import { IconButton } from '@/components/IconButton'
import { NotFound } from '@/components/NotFound'
import { Notice } from '@/components/Notice'
import { PageHeader } from '@/components/PageHeader'
import { SessionStateBadge } from '@/components/SessionStateBadge'
import { Split } from '@/components/Split'
import { Terminal } from '@/components/Terminal'
import { TerminalKeys } from '@/components/TerminalKeys'
import { Text } from '@/components/Text'
import { Button } from '@/components/ui/button'
import { countProcesses } from '@/demo/selectors'
import { AccountLabel } from '@/features/project/AccountLabel'
import { RenameSessionDialog } from '@/features/session/RenameSessionDialog'
import { SessionSide } from '@/features/session/SessionSide'
import { LinkRequestDialog } from '@/features/signins/LinkRequestDialog'
import { useDemo } from '@/hooks/useDemo'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import type { TerminalKeyName } from '@/lib/terminalKeys'

interface SessionPageProps {
  projectId: string
  sessionId: string
}

export function SessionPage({ projectId, sessionId }: SessionPageProps) {
  const { t } = useTranslation()
  const { state, dispatch } = useDemo()
  const touch = useMediaQuery('(pointer: coarse), (max-width: 1023px)')
  const [signingIn, setSigningIn] = useState<string | null>(null)
  const [renaming, setRenaming] = useState(false)
  const [sent, setSent] = useState<TerminalKeyName | null>(null)
  const project = state.projects.find((entry) => entry.id === projectId)
  const session = state.sessions.find(
    (entry) => entry.id === sessionId && entry.projectId === projectId,
  )
  if (!project || !session) return <NotFound />

  const stopped = session.state === 'stopped'
  const tasks = countProcesses(session.processes)
  const requests = state.linkRequests.filter(
    (request) => request.sessionId === session.id,
  )

  return (
    <>
      <PageHeader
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
          stopped ? (
            <Button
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
                onClick={() =>
                  dispatch({ type: 'restartSession', sessionId: session.id })
                }
              >
                <Icon icon={RotateCw} />
                {t('session.restart')}
              </Button>
              <Button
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
      />
      {requests.map((request) => {
        const server = state.mcpServers.find(
          (entry) => entry.id === request.serverId,
        )
        if (!server) return null
        return (
          <Notice
            key={request.id}
            tone="attention"
            icon={ExternalLink}
            actions={
              <>
                <Button
                  size="sm"
                  variant="primary"
                  onClick={() => setSigningIn(server.id)}
                >
                  {t('common.signIn')}
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() =>
                    dispatch({
                      type: 'dismissLinkRequest',
                      requestId: request.id,
                    })
                  }
                >
                  {t('session.notNow')}
                </Button>
              </>
            }
          >
            {t('session.linkRequest', { server: server.name })}
          </Notice>
        )
      })}
      <Split
        main={
          <>
            <Terminal
              label={t('session.terminal')}
              title={t('session.terminalTitle', {
                project: project.name,
                session: session.name,
              })}
              status={
                sent
                  ? t('session.keySent', { key: t(`terminalKeys.${sent}`) })
                  : t('session.remoteOn')
              }
              lines={session.transcript}
              cursor={!stopped}
              keys={touch && !stopped && <TerminalKeys onKey={setSent} />}
              className="min-h-96"
            />
            <Text size="small">
              {stopped
                ? t('session.stoppedNote')
                : tasks > 0
                  ? t('session.restartKills', { count: tasks })
                  : t('session.restartKeeps')}
            </Text>
          </>
        }
        aside={<SessionSide project={project} session={session} />}
      />
      <LinkRequestDialog
        serverId={signingIn}
        onClose={() => setSigningIn(null)}
      />
      <RenameSessionDialog
        session={session}
        open={renaming}
        onOpenChange={setRenaming}
      />
    </>
  )
}
