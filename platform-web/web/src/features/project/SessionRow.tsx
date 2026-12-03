import { useTranslation } from 'react-i18next'

import { RowLink } from '@/components/RowLink'
import { SessionStateBadge } from '@/components/SessionStateBadge'
import { Badge } from '@/components/ui/badge'
import {
  accountLabel,
  countProcesses,
  daysUntilArchive,
} from '@/demo/selectors'
import type { Session } from '@/demo/types'
import { useAgo } from '@/hooks/useAgo'
import { useDemo } from '@/hooks/useDemo'

interface SessionRowProps {
  session: Session
}

export function SessionRow({ session }: SessionRowProps) {
  const { t } = useTranslation()
  const { state } = useDemo()
  const ago = useAgo()
  const tasks = countProcesses(session.processes)
  const days = daysUntilArchive(session)
  return (
    <RowLink
      to="/projects/$projectId/sessions/$sessionId"
      params={{ projectId: session.projectId, sessionId: session.id }}
      heading={session.name}
      description={t('sessions.meta', {
        folder: session.folder,
        account: accountLabel(state, session.accountId),
        when: ago(session.changedAt),
      })}
      meta={
        <>
          <SessionStateBadge state={session.state} />
          {tasks > 0 && <Badge>{t('sessions.tasks', { count: tasks })}</Badge>}
          {days !== null && (
            <Badge tone="attention">
              {t('sessions.archivesIn', { count: days })}
            </Badge>
          )}
        </>
      }
    />
  )
}
