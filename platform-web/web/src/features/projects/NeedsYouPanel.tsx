import { useTranslation } from 'react-i18next'

import { Panel } from '@/components/Panel'
import { RowLink } from '@/components/RowLink'
import { RowList } from '@/components/RowList'
import { SessionDot } from '@/components/SessionDot'
import { StatusDot } from '@/components/StatusDot'
import { isArchived } from '@/demo/selectors'
import { useAgo } from '@/hooks/useAgo'
import { useDemo } from '@/hooks/useDemo'

export function NeedsYouPanel() {
  const { t } = useTranslation()
  const { state } = useDemo()
  const ago = useAgo()

  const asking = state.sessions.filter(
    (session) => session.state === 'needsYou' && !isArchived(session),
  )
  if (asking.length === 0 && state.linkRequests.length === 0) return null

  return (
    <Panel tone="attention" title={t('needsYou.title')} gap="none">
      <RowList>
        {asking.map((session) => (
          <RowLink
            key={session.id}
            to="/projects/$projectId/sessions/$sessionId"
            params={{ projectId: session.projectId, sessionId: session.id }}
            leading={<SessionDot state={session.state} />}
            heading={session.name}
            description={t('needsYou.asked', {
              project: session.projectId,
              when: ago(session.changedAt),
            })}
          />
        ))}
        {state.linkRequests.map((request) => {
          const session = state.sessions.find(
            (entry) => entry.id === request.sessionId,
          )
          const server = state.mcpServers.find(
            (entry) => entry.id === request.serverId,
          )
          if (!session || !server) return null
          return (
            <RowLink
              key={request.id}
              to="/projects/$projectId/sessions/$sessionId/mcp"
              params={{ projectId: session.projectId, sessionId: session.id }}
              leading={<StatusDot tone="attention" />}
              heading={t('needsYou.signIn', { server: server.name })}
              description={t('needsYou.signInFor', {
                project: session.projectId,
                session: session.name,
              })}
            />
          )
        })}
      </RowList>
    </Panel>
  )
}
