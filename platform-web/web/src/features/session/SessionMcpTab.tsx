import { Plug } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Icon } from '@/components/Icon'
import { Panel } from '@/components/Panel'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { McpServer, Session } from '@/demo/types'
import { McpServerRows } from '@/features/project/McpServerRows'
import { ManageLink } from '@/features/session/ManageLink'
import { McpSignInSteps } from '@/features/session/McpSignInSteps'
import { McpTokenForm } from '@/features/session/McpTokenForm'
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
    if (server.failed) {
      return (
        <Badge tone="danger" wrap>
          {t('tools.failed')}
        </Badge>
      )
    }
    if (server.needsSignIn && !server.signedIn) {
      return (
        <Badge tone="attention" wrap>
          {t(`tools.required.${server.auth}`)}
        </Badge>
      )
    }
    return null
  }

  function actionOf(server: McpServer) {
    if (!server.needsSignIn) return null
    if (server.signedIn) {
      return (
        <Button
          size="row"
          onClick={() => dispatch({ type: 'signOutMcp', serverId: server.id })}
        >
          {t('common.signOut')}
        </Button>
      )
    }
    return (
      signingIn !== server.id && (
        <Button
          size="row"
          variant="primary"
          onClick={() => setSigningIn(server.id)}
        >
          {t('common.signIn')}
        </Button>
      )
    )
  }

  function signInOf(server: McpServer) {
    if (signingIn !== server.id || server.signedIn) return null
    if (server.auth === 'token') {
      return (
        <McpTokenForm
          server={server}
          onFinish={() => setSigningIn(null)}
          onCancel={() => cancel(server)}
        />
      )
    }
    return (
      <McpSignInSteps
        server={server}
        onFinish={() => setSigningIn(null)}
        onCancel={() => cancel(server)}
      />
    )
  }

  return (
    <Panel title={t('tools.mcp')}>
      <McpServerRows
        projectId={session.projectId}
        leading={() => <Icon icon={Plug} className="text-ink-2" />}
        description={stateOf}
        trailing={actionOf}
        detail={signInOf}
      />
      <ManageLink projectId={session.projectId} part="mcp" />
    </Panel>
  )
}
