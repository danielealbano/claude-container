import { zodResolver } from '@hookform/resolvers/zod'
import { UserPlus } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'

import { Cluster } from '@/components/Cluster'
import { Form } from '@/components/Form'
import { Icon } from '@/components/Icon'
import { TextField } from '@/components/TextField'
import { Button } from '@/components/ui/button'
import type { Project } from '@/demo/types'
import { useDemo } from '@/hooks/useDemo'
import { useNotify } from '@/hooks/useNotify'

interface AddMemberFormProps {
  project: Project
  onDone: () => void
}

export function AddMemberForm({ project, onDone }: AddMemberFormProps) {
  const { t } = useTranslation()
  const { dispatch } = useDemo()
  const notify = useNotify()
  const schema = z.object({
    email: z
      .email()
      .refine(
        (email) => !project.members.some((member) => member.email === email),
      ),
  })
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { email: '' },
  })
  const add = form.handleSubmit(({ email }) => {
    dispatch({ type: 'addMember', projectId: project.id, email })
    notify(t('members.added', { email }))
    onDone()
  })
  return (
    <Form onSubmit={(event) => void add(event)}>
      <TextField
        id="add-member-email"
        type="email"
        label={t('members.add')}
        placeholder="name@example.com"
        error={form.formState.errors.email && t('members.emailInvalid')}
        {...form.register('email')}
      />
      <Cluster>
        <Button variant="primary" type="submit">
          <Icon icon={UserPlus} />
          {t('members.addButton')}
        </Button>
        <Button variant="ghost" onClick={onDone}>
          {t('common.cancel')}
        </Button>
      </Cluster>
    </Form>
  )
}
