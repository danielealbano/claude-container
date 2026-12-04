import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from '@tanstack/react-router'
import { useForm, useWatch } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'

import { BackLink } from '@/components/BackLink'
import { ButtonLink } from '@/components/ButtonLink'
import { Cluster } from '@/components/Cluster'
import { Form } from '@/components/Form'
import { IconField } from '@/components/IconField'
import { PageHeader } from '@/components/PageHeader'
import { Panel } from '@/components/Panel'
import { TextField } from '@/components/TextField'
import { Button } from '@/components/ui/button'
import { useDemo } from '@/hooks/useDemo'
import { defaultIcon, type IconId, isIconId } from '@/lib/iconSet'
import { uniqueSlug } from '@/lib/slug'

const schema = z.object({
  name: z.string().trim().min(1),
  icon: z.custom<IconId>(
    (value) => typeof value === 'string' && isIconId(value),
  ),
})
const reservedIds = ['new']

export function NewProjectPage() {
  const { t } = useTranslation()
  const { state, dispatch } = useDemo()
  const navigate = useNavigate()
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: '', icon: defaultIcon },
  })
  const icon = useWatch({ control: form.control, name: 'icon' })

  const create = form.handleSubmit(({ name, icon: chosen }) => {
    const id = uniqueSlug(name, [
      ...reservedIds,
      ...state.projects.map((project) => project.id),
    ])
    dispatch({ type: 'addProject', id, name, icon: chosen })
    void navigate({ to: '/projects/$projectId', params: { projectId: id } })
  })

  return (
    <>
      <PageHeader
        back={<BackLink to="/projects">{t('nav.projects')}</BackLink>}
        title={t('newProject.title')}
      />
      <Panel className="max-w-2xl">
        <Form onSubmit={(event) => void create(event)}>
          <TextField
            id="new-project-name"
            label={t('newProject.name')}
            error={form.formState.errors.name && t('newProject.nameRequired')}
            {...form.register('name')}
          />
          <IconField
            id="new-project-icon"
            label={t('icons.label')}
            value={icon}
            onValueChange={(next) => form.setValue('icon', next)}
          />
          <Cluster>
            <Button variant="primary" type="submit">
              {t('newProject.create')}
            </Button>
            <ButtonLink to="/projects" variant="ghost">
              {t('common.cancel')}
            </ButtonLink>
          </Cluster>
        </Form>
      </Panel>
    </>
  )
}
