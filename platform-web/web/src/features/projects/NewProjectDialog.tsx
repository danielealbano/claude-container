import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from '@tanstack/react-router'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'

import { Form } from '@/components/Form'
import { Modal } from '@/components/Modal'
import { TextField } from '@/components/TextField'
import { Button } from '@/components/ui/button'
import { useDemo } from '@/hooks/useDemo'
import { uniqueSlug } from '@/lib/slug'

const schema = z.object({ name: z.string().trim().min(1) })

interface NewProjectDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function NewProjectDialog({
  open,
  onOpenChange,
}: NewProjectDialogProps) {
  const { t } = useTranslation()
  const { state, dispatch } = useDemo()
  const navigate = useNavigate()
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: '' },
  })

  const create = form.handleSubmit(({ name }) => {
    const id = uniqueSlug(
      name,
      state.projects.map((project) => project.id),
    )
    dispatch({ type: 'addProject', id, name })
    onOpenChange(false)
    form.reset()
    void navigate({ to: '/projects/$projectId', params: { projectId: id } })
  })

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={t('newProject.title')}
      description={t('newProject.description')}
      footer={
        <>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            {t('common.cancel')}
          </Button>
          <Button variant="primary" type="submit" form="new-project">
            {t('newProject.create')}
          </Button>
        </>
      }
    >
      <Form id="new-project" onSubmit={(event) => void create(event)}>
        <TextField
          id="new-project-name"
          label={t('newProject.name')}
          error={form.formState.errors.name && t('newProject.nameRequired')}
          {...form.register('name')}
        />
      </Form>
    </Modal>
  )
}
