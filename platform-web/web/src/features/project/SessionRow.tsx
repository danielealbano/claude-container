import { Activity } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { RowLink } from '@/components/RowLink'
import { SessionStateBadge } from '@/components/SessionStateBadge'
import { Stat } from '@/components/Stat'
import { Badge } from '@/components/ui/badge'
import { daysUntilArchive, tasksOf } from '@/demo/selectors'
import type { Session } from '@/demo/types'
import { SessionStats } from '@/features/project/SessionStats'

interface SessionRowProps {
  session: Session
}

export function SessionRow({ session }: SessionRowProps) {
  const { t } = useTranslation()
  const tasks = tasksOf(session).length
  const days = daysUntilArchive(session)
  return (
    <RowLink
      to="/projects/$projectId/sessions/$sessionId"
      params={{ projectId: session.projectId, sessionId: session.id }}
      heading={session.name}
      description={<SessionStats session={session} />}
      meta={
        <>
          <SessionStateBadge state={session.state} />
          {tasks > 0 && (
            <Badge>
              <Stat icon={Activity} label={t('sessions.tasksLabel')}>
                {tasks}
              </Stat>
            </Badge>
          )}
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
