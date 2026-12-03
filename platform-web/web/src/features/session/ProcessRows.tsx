import { Fragment } from 'react'
import { useTranslation } from 'react-i18next'

import { Nested } from '@/components/Nested'
import { Row } from '@/components/Row'
import { RowList } from '@/components/RowList'
import { Button } from '@/components/ui/button'
import type { Process } from '@/demo/types'
import { useDemo } from '@/hooks/useDemo'

interface ProcessRowsProps {
  sessionId: string
  processes: Process[]
}

export function ProcessRows({ sessionId, processes }: ProcessRowsProps) {
  const { t } = useTranslation()
  const { dispatch } = useDemo()
  return (
    <RowList>
      {processes.map((process) => (
        <Fragment key={process.pid}>
          <Row
            title={process.command}
            description={t('processes.meta', {
              pid: process.pid,
              minutes: process.minutes,
              cpu: process.cpu,
              memory: process.memoryMb,
            })}
            trailing={
              <Button
                variant="danger"
                size="sm"
                aria-label={t('processes.killNamed', {
                  command: process.command,
                })}
                onClick={() =>
                  dispatch({
                    type: 'killProcess',
                    sessionId,
                    pid: process.pid,
                  })
                }
              >
                {t('processes.kill')}
              </Button>
            }
          />
          {process.children.length > 0 && (
            <Nested>
              <ProcessRows sessionId={sessionId} processes={process.children} />
            </Nested>
          )}
        </Fragment>
      ))}
    </RowList>
  )
}
