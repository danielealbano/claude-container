import { useTranslation } from 'react-i18next'

import { Modal } from '@/components/Modal'
import { Section } from '@/components/Section'
import { Text } from '@/components/Text'
import { Button } from '@/components/ui/button'
import { activeSessions } from '@/demo/selectors'
import { ProcessList } from '@/features/project/ProcessList'
import { useDemo } from '@/hooks/useDemo'

interface ProcessesDialogProps {
  projectId: string
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ProcessesDialog({
  projectId,
  open,
  onOpenChange,
}: ProcessesDialogProps) {
  const { t } = useTranslation()
  const { state } = useDemo()
  const sessions = activeSessions(state, projectId).filter(
    (session) => session.state !== 'stopped',
  )
  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      size="lg"
      title={t('processes.title')}
      description={t('processes.description', { project: projectId })}
      footnote={t('processes.footnote')}
      footer={
        <Button onClick={() => onOpenChange(false)}>{t('common.close')}</Button>
      }
    >
      {sessions.length === 0 && <Text>{t('processes.none')}</Text>}
      {sessions.map((session) => (
        <Section key={session.id} title={session.name}>
          <ProcessList sessionId={session.id} processes={session.processes} />
        </Section>
      ))}
    </Modal>
  )
}
