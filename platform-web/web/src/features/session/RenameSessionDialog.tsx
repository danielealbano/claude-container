import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'

import { Form } from '@/components/Form'
import { Modal } from '@/components/Modal'
import { TextField } from '@/components/TextField'
import { Button } from '@/components/ui/button'
import type { Session } from '@/demo/types'
import { useDemo } from '@/hooks/useDemo'

const schema = z.object({ name: z.string().trim().min(1) })

interface RenameSessionDialogProps {
  session: Session
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function RenameSessionDialog({
  session,
  open,
  onOpenChange,
}: RenameSessionDialogProps) {
  const { t } = useTranslation()
  const { dispatch } = useDemo()
  const form = useForm({
    resolver: zodResolver(schema),
    values: { name: session.name },
  })

  const save = form.handleSubmit(({ name }) => {
    dispatch({ type: 'renameSession', sessionId: session.id, name })
    onOpenChange(false)
  })

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={t('session.rename')}
      footnote={t('session.renameNote')}
      footer={
        <>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            {t('common.cancel')}
          </Button>
          <Button variant="primary" type="submit" form="rename-session">
            {t('common.save')}
          </Button>
        </>
      }
    >
      <Form id="rename-session" onSubmit={(event) => void save(event)}>
        <TextField
          id="rename-session-name"
          label={t('session.name')}
          error={form.formState.errors.name && t('newSession.nameRequired')}
          {...form.register('name')}
        />
      </Form>
    </Modal>
  )
}
