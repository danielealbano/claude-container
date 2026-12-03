import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'

import { Form } from '@/components/Form'
import { TextField } from '@/components/TextField'
import { Button } from '@/components/ui/button'
import type { Session } from '@/demo/types'
import { useDemo } from '@/hooks/useDemo'

const schema = z.object({ name: z.string().trim().min(1) })

interface RenameSessionFormProps {
  session: Session
  onDone: () => void
}

export function RenameSessionForm({ session, onDone }: RenameSessionFormProps) {
  const { t } = useTranslation()
  const { dispatch } = useDemo()
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: session.name },
  })

  const save = form.handleSubmit(({ name }) => {
    dispatch({ type: 'renameSession', sessionId: session.id, name })
    onDone()
  })

  return (
    <Form layout="inline" onSubmit={(event) => void save(event)}>
      <TextField
        id="rename-session-name"
        label={t('session.name')}
        labelHidden
        error={form.formState.errors.name && t('newSession.nameRequired')}
        {...form.register('name')}
      />
      <Button variant="primary" type="submit">
        {t('common.save')}
      </Button>
      <Button variant="ghost" onClick={onDone}>
        {t('common.cancel')}
      </Button>
    </Form>
  )
}
