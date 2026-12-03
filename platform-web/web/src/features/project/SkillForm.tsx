import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'

import { Cluster } from '@/components/Cluster'
import { Form } from '@/components/Form'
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

interface SkillFormProps {
  projectId: string
  skill?: Skill
  onDone?: () => void
}

export function SkillForm({ projectId, skill, onDone }: SkillFormProps) {
  const { t } = useTranslation()
  const { state, dispatch } = useDemo()
  const notify = useNotify()
  const fieldId = `skill-${skill?.id ?? 'new'}`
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
    form.reset()
    onDone?.()
  })

  return (
    <Form onSubmit={(event) => void save(event)}>
      <TextField
        id={`${fieldId}-name`}
        label={t('skillForm.name')}
        error={errors.name && t('skillForm.nameRequired')}
        {...form.register('name')}
      />
      <TextField
        id={`${fieldId}-description`}
        label={t('skillForm.when')}
        hint={t('skillForm.whenHint')}
        error={errors.description && t('skillForm.whenRequired')}
        {...form.register('description')}
      />
      <TextAreaField
        id={`${fieldId}-instructions`}
        label={t('skillForm.instructions')}
        error={errors.instructions && t('skillForm.instructionsRequired')}
        {...form.register('instructions')}
      />
      <Cluster>
        <Button variant="primary" type="submit">
          {skill ? t('common.save') : t('skillForm.add')}
        </Button>
        {onDone && (
          <Button variant="ghost" onClick={onDone}>
            {t('common.cancel')}
          </Button>
        )}
      </Cluster>
    </Form>
  )
}
