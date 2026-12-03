import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'

import { Form } from '@/components/Form'
import { Modal } from '@/components/Modal'
import { TextField } from '@/components/TextField'
import { Button } from '@/components/ui/button'
import { useDemo } from '@/hooks/useDemo'
import { useNotify } from '@/hooks/useNotify'
import { uniqueSlug } from '@/lib/slug'

const schema = z.object({
  repository: z
    .string()
    .trim()
    .regex(/^https:\/\/\S+\/\S+$/),
})

function nameOf(repository: string): string {
  const last = repository.replace(/\/+$/, '').split('/').at(-1) ?? repository
  return last.replace(/\.git$/, '')
}

interface PluginDialogProps {
  projectId: string
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function PluginDialog({
  projectId,
  open,
  onOpenChange,
}: PluginDialogProps) {
  const { t } = useTranslation()
  const { state, dispatch } = useDemo()
  const notify = useNotify()
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { repository: '' },
  })

  const add = form.handleSubmit(({ repository }) => {
    const name = nameOf(repository)
    dispatch({
      type: 'savePlugin',
      plugin: {
        id: uniqueSlug(
          `${projectId}-${name}`,
          state.plugins.map((plugin) => plugin.id),
        ),
        projectId,
        name,
        repository,
        addedBy: state.user,
      },
    })
    notify(t('pluginForm.added', { name }))
    form.reset()
    onOpenChange(false)
  })

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={t('pluginForm.title')}
      description={t('pluginForm.description')}
      footnote={t('pluginForm.footnote')}
      footer={
        <>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            {t('common.cancel')}
          </Button>
          <Button variant="primary" type="submit" form="plugin">
            {t('pluginForm.add')}
          </Button>
        </>
      }
    >
      <Form id="plugin" onSubmit={(event) => void add(event)}>
        <TextField
          id="plugin-repository"
          label={t('pluginForm.repository')}
          hint={t('pluginForm.repositoryHint')}
          placeholder="https://github.com/example/team-conventions.git"
          error={
            form.formState.errors.repository &&
            t('pluginForm.repositoryInvalid')
          }
          {...form.register('repository')}
        />
      </Form>
    </Modal>
  )
}
