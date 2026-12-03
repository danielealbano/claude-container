import { useTranslation } from 'react-i18next'

import { DataState } from '@/components/DataState'
import { Panel } from '@/components/Panel'
import type { Session } from '@/demo/types'
import { ProcessRows } from '@/features/session/ProcessRows'

interface ProcessesTabProps {
  session: Session
}

export function ProcessesTab({ session }: ProcessesTabProps) {
  const { t } = useTranslation()
  return (
    <Panel title={t('processes.title')} description={t('processes.text')}>
      <DataState
        empty={session.processes.length === 0 ? t('processes.none') : undefined}
      >
        <ProcessRows sessionId={session.id} processes={session.processes} />
      </DataState>
    </Panel>
  )
}
