import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Panel } from '@/components/Panel'
import { Tag } from '@/components/Tag'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { McpServer, Session } from '@/demo/types'
import { McpServerRows } from '@/features/project/McpServerRows'
import { ManageLink } from '@/features/session/ManageLink'
import { McpSignInSteps } from '@/features/session/McpSignInSteps'
import { useDemo } from '@/hooks/useDemo'

interface SessionMcpTabProps {
  session: Session
}

export function SessionMcpTab({ session }: SessionMcpTabProps) {
  const { t } = useTranslation()
  const { state, dispatch } = useDemo()
  const requests = state.linkRequests.filter(
    (request) => request.sessionId === session.id,
  )
  const [signingIn, setSigningIn] = useState<string | null>(
    requests[0]?.serverId ?? null,
  )

  function cancel(server: McpServer) {
    setSigningIn(null)
    for (const request of requests) {
      if (request.serverId === server.id) {
        dispatch({ type: 'dismissLinkRequest', requestId: request.id })
      }
    }
  }

  function stateOf(server: McpServer) {
    if (!server.needsSignIn) return <Tag>{t('tools.noSignIn')}</Tag>
    if (server.signedIn) {
      return (
        <>
          <Badge tone="live">{t('tools.signedIn')}</Badge>
          <Button
            size="sm"
            onClick={() =>
              dispatch({ type: 'signOutMcp', serverId: server.id })
            }
          >
            {t('common.signOut')}
          </Button>
        </>
      )
    }
    return (
      signingIn !== server.id && (
        <Button
          size="sm"
          variant="primary"
          onClick={() => setSigningIn(server.id)}
        >
          {t('common.signIn')}
        </Button>
      )
    )
  }

  return (
    <Panel title={t('tools.mcp')}>
      <McpServerRows
        projectId={session.projectId}
        trailing={stateOf}
        detail={(server) =>
          signingIn === server.id &&
          !server.signedIn && (
            <McpSignInSteps
              server={server}
              onFinish={() => setSigningIn(null)}
              onCancel={() => cancel(server)}
            />
          )
        }
      />
      <ManageLink projectId={session.projectId} part="mcp" />
    </Panel>
  )
}
