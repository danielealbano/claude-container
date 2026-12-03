import { useTranslation } from 'react-i18next'

import { Text } from '@/components/Text'
import type { Process } from '@/demo/types'
import { ProcessRows } from '@/features/project/ProcessRows'

interface ProcessListProps {
  sessionId: string
  processes: Process[]
}

export function ProcessList({ sessionId, processes }: ProcessListProps) {
  const { t } = useTranslation()
  if (processes.length === 0) {
    return <Text size="small">{t('processes.none')}</Text>
  }
  return <ProcessRows sessionId={sessionId} processes={processes} />
}
