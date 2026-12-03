import { useTranslation } from 'react-i18next'

import { DataState } from '@/components/DataState'
import { Panel } from '@/components/Panel'
import { RowList } from '@/components/RowList'
import { Split } from '@/components/Split'
import { activeSessions } from '@/demo/selectors'
import type { Project } from '@/demo/types'
import { ContainerPanel } from '@/features/project/ContainerPanel'
import { SessionRow } from '@/features/project/SessionRow'
import { useDemo } from '@/hooks/useDemo'

interface SessionsTabProps {
  project: Project
}

export function SessionsTab({ project }: SessionsTabProps) {
  const { t } = useTranslation()
  const { state } = useDemo()
  const sessions = activeSessions(state, project.id)
  return (
    <Split
      main={
        <Panel title={t('sessions.title')} description={t('sessions.note')}>
          <DataState
            empty={sessions.length === 0 ? t('sessions.empty') : undefined}
          >
            <RowList>
              {sessions.map((session) => (
                <SessionRow key={session.id} session={session} />
              ))}
            </RowList>
          </DataState>
        </Panel>
      }
      aside={<ContainerPanel projectId={project.id} />}
    />
  )
}
