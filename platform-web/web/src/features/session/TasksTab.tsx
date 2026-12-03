import { useTranslation } from 'react-i18next'

import { DataState } from '@/components/DataState'
import { Panel } from '@/components/Panel'
import { Row } from '@/components/Row'
import { RowList } from '@/components/RowList'
import { Button } from '@/components/ui/button'
import { tasksOf } from '@/demo/selectors'
import type { Session } from '@/demo/types'
import { useDemo } from '@/hooks/useDemo'

interface TasksTabProps {
  session: Session
}

export function TasksTab({ session }: TasksTabProps) {
  const { t } = useTranslation()
  const { dispatch } = useDemo()
  const tasks = tasksOf(session)
  return (
    <Panel title={t('session.tasksTitle')} description={t('session.tasksText')}>
      <DataState
        empty={tasks.length === 0 ? t('session.tasksEmpty') : undefined}
      >
        <RowList>
          {tasks.map((task) => (
            <Row
              key={task.pid}
              title={task.command}
              description={t('session.taskMeta', {
                minutes: task.minutes,
                cpu: task.cpu,
                memory: task.memoryMb,
              })}
              trailing={
                <Button
                  variant="danger"
                  size="sm"
                  aria-label={t('session.stopTask', { command: task.command })}
                  onClick={() =>
                    dispatch({
                      type: 'killProcess',
                      sessionId: session.id,
                      pid: task.pid,
                    })
                  }
                >
                  {t('session.stop')}
                </Button>
              }
            />
          ))}
        </RowList>
      </DataState>
    </Panel>
  )
}
