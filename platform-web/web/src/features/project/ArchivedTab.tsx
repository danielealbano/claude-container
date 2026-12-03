import { useNavigate } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

import { DataState } from '@/components/DataState'
import { Panel } from '@/components/Panel'
import { Row } from '@/components/Row'
import { RowList } from '@/components/RowList'
import { Text } from '@/components/Text'
import { TextLink } from '@/components/TextLink'
import { Button } from '@/components/ui/button'
import {
  accountLabel,
  archiveAfterDays,
  archivedSessions,
  remindDaysBefore,
} from '@/demo/selectors'
import type { Project, Session } from '@/demo/types'
import { useAgo } from '@/hooks/useAgo'
import { useDemo } from '@/hooks/useDemo'

interface ArchivedTabProps {
  project: Project
}

export function ArchivedTab({ project }: ArchivedTabProps) {
  const { t } = useTranslation()
  const { state, dispatch } = useDemo()
  const navigate = useNavigate()
  const ago = useAgo()
  const sessions = archivedSessions(state, project.id)

  function resume(session: Session) {
    dispatch({ type: 'resumeSession', sessionId: session.id })
    void navigate({
      to: '/projects/$projectId/sessions/$sessionId',
      params: { projectId: project.id, sessionId: session.id },
    })
  }

  return (
    <Panel
      title={t('archived.title')}
      description={t('archived.text', { count: archiveAfterDays })}
    >
      <DataState
        empty={sessions.length === 0 ? t('archived.empty') : undefined}
      >
        <RowList>
          {sessions.map((session) => (
            <Row
              key={session.id}
              title={session.name}
              description={t('sessions.meta', {
                folder: session.folder,
                account: accountLabel(state, session.accountId),
                when: ago(session.changedAt),
              })}
              trailing={
                <Button size="sm" onClick={() => resume(session)}>
                  {t('sessions.resume')}
                </Button>
              }
            />
          ))}
        </RowList>
      </DataState>
      <Text size="small" tone="faint">
        {t('archived.reminder', { count: remindDaysBefore })}{' '}
        <TextLink to="/accounts">{t('archived.reminderLink')}</TextLink>
      </Text>
    </Panel>
  )
}
