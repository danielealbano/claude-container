import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'

import { Form } from '@/components/Form'
import { Modal } from '@/components/Modal'
import { TextAreaField } from '@/components/TextAreaField'
import { TextField } from '@/components/TextField'
import { Button } from '@/components/ui/button'
import type { Skill } from '@/demo/types'
import { useDemo } from '@/hooks/useDemo'
import { useNotify } from '@/hooks/useNotify'
import { uniqueSlug } from '@/lib/slug'

const schema = z.object({
  name: z.string().trim().min(1),
  description: z.string().trim().min(1),
  instructions: z.string().trim().min(1),
})

interface SkillDialogProps {
  projectId: string
  skill: Skill | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SkillDialog({
  projectId,
  skill,
  open,
  onOpenChange,
}: SkillDialogProps) {
  const { t } = useTranslation()
  const { state, dispatch } = useDemo()
  const notify = useNotify()
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: skill?.name ?? '',
      description: skill?.description ?? '',
      instructions: skill?.instructions ?? '',
    },
  })
  const errors = form.formState.errors

  const save = form.handleSubmit((values) => {
    dispatch({
      type: 'saveSkill',
      skill: {
        id:
          skill?.id ??
          uniqueSlug(
            `${projectId}-${values.name}`,
            state.skills.map((entry) => entry.id),
          ),
        projectId,
        addedBy: skill?.addedBy ?? state.user,
        ...values,
      },
    })
    notify(t('skillForm.saved', { name: values.name }))
    onOpenChange(false)
  })

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={skill ? t('skillForm.editTitle') : t('skillForm.addTitle')}
      description={t('skillForm.description')}
      footer={
        <>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            {t('common.cancel')}
          </Button>
          <Button variant="primary" type="submit" form="skill">
            {skill ? t('common.save') : t('skillForm.add')}
          </Button>
        </>
      }
    >
      <Form id="skill" onSubmit={(event) => void save(event)}>
        <TextField
          id="skill-name"
          label={t('skillForm.name')}
          error={errors.name && t('skillForm.nameRequired')}
          {...form.register('name')}
        />
        <TextField
          id="skill-description"
          label={t('skillForm.when')}
          hint={t('skillForm.whenHint')}
          error={errors.description && t('skillForm.whenRequired')}
          {...form.register('description')}
        />
        <TextAreaField
          id="skill-instructions"
          label={t('skillForm.instructions')}
          error={errors.instructions && t('skillForm.instructionsRequired')}
          {...form.register('instructions')}
        />
      </Form>
    </Modal>
  )
}
