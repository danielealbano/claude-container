import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from '@tanstack/react-router'
import { SquareTerminal } from 'lucide-react'
import { useForm, useWatch } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'

import { ChoiceCards } from '@/components/ChoiceCards'
import { Form } from '@/components/Form'
import { Icon } from '@/components/Icon'
import { Modal } from '@/components/Modal'
import { SelectField } from '@/components/SelectField'
import { Text } from '@/components/Text'
import { TextField } from '@/components/TextField'
import { TextLink } from '@/components/TextLink'
import { Button } from '@/components/ui/button'
import { demoNow } from '@/demo/time'
import type { Project } from '@/demo/types'
import { useDemo } from '@/hooks/useDemo'
import { slugify, uniqueSlug } from '@/lib/slug'

const schema = z
  .object({
    name: z.string().trim().min(1),
    where: z.enum(['existing', 'empty', 'repository']),
    folder: z.string(),
    newFolder: z.string().trim(),
    repository: z.string().trim(),
    accountId: z.string().min(1),
  })
  .superRefine((values, context) => {
    if (values.where === 'empty' && !values.newFolder) {
      context.addIssue({ code: 'custom', path: ['newFolder'] })
    }
    if (values.where === 'repository' && !values.repository) {
      context.addIssue({ code: 'custom', path: ['repository'] })
    }
  })

const wholeProject = '/'

interface NewSessionDialogProps {
  project: Project
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function NewSessionDialog({
  project,
  open,
  onOpenChange,
}: NewSessionDialogProps) {
  const { t } = useTranslation()
  const { state, dispatch } = useDemo()
  const navigate = useNavigate()
  const accounts = state.accounts.filter((account) => account.loggedIn)
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      where: 'existing' as const,
      folder: project.folders[0] ?? wholeProject,
      newFolder: '',
      repository: '',
      accountId: accounts[0]?.id ?? '',
    },
  })
  const where = useWatch({ control: form.control, name: 'where' })
  const folder = useWatch({ control: form.control, name: 'folder' })
  const accountId = useWatch({ control: form.control, name: 'accountId' })
  const errors = form.formState.errors

  const start = form.handleSubmit((values) => {
    const id = uniqueSlug(
      values.name,
      state.sessions.map((session) => session.id),
    )
    const target =
      values.where === 'existing'
        ? values.folder
        : `${slugify(values.where === 'empty' ? values.newFolder : values.name) || id}/`
    dispatch({
      type: 'startSession',
      session: {
        id,
        projectId: project.id,
        name: values.name,
        folder: target,
        accountId: values.accountId,
        state: 'idle',
        context: 0,
        changedAt: demoNow,
        processes: [],
        transcript: [
          {
            id: 'a',
            tone: 'dim',
            text: `~/projects/${project.id}/${target === wholeProject ? '' : target}`,
          },
        ],
      },
    })
    onOpenChange(false)
    form.reset()
    void navigate({
      to: '/projects/$projectId/sessions/$sessionId',
      params: { projectId: project.id, sessionId: id },
    })
  })

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={t('newSession.title')}
      description={t('newSession.description', { project: project.name })}
      footnote={t('newSession.footnote')}
      footer={
        <>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            {t('common.cancel')}
          </Button>
          <Button variant="primary" type="submit" form="new-session">
            <Icon icon={SquareTerminal} />
            {t('newSession.start')}
          </Button>
        </>
      }
    >
      <Form id="new-session" onSubmit={(event) => void start(event)}>
        <TextField
          id="new-session-name"
          label={t('newSession.name')}
          hint={t('newSession.nameHint')}
          error={errors.name && t('newSession.nameRequired')}
          {...form.register('name')}
        />
        <ChoiceCards
          legend={t('newSession.where')}
          value={where}
          onValueChange={(next) => form.setValue('where', next)}
          choices={[
            {
              value: 'existing',
              label: t('newSession.existing'),
              content: (
                <SelectField
                  id="new-session-folder"
                  label={t('newSession.folder')}
                  value={folder}
                  onValueChange={(next) => form.setValue('folder', next)}
                  options={[
                    ...project.folders.map((entry) => ({
                      value: entry,
                      label: entry,
                    })),
                    {
                      value: wholeProject,
                      label: t('newSession.wholeProject'),
                    },
                  ]}
                />
              ),
            },
            {
              value: 'empty',
              label: t('newSession.empty'),
              content: (
                <TextField
                  id="new-session-new-folder"
                  label={t('newSession.newFolder')}
                  error={errors.newFolder && t('newSession.newFolderRequired')}
                  {...form.register('newFolder')}
                />
              ),
            },
            {
              value: 'repository',
              label: t('newSession.repository'),
              description: t('newSession.repositoryNote'),
              content: (
                <TextField
                  id="new-session-repository"
                  label={t('newSession.repositoryAddress')}
                  placeholder="https://github.com/example/billing-api.git"
                  error={
                    errors.repository && t('newSession.repositoryRequired')
                  }
                  {...form.register('repository')}
                />
              ),
            },
          ]}
        />
        <SelectField
          id="new-session-account"
          label={t('newSession.account')}
          value={accountId}
          onValueChange={(next) => form.setValue('accountId', next)}
          options={accounts.map((account) => ({
            value: account.id,
            label: t('newSession.accountOption', {
              plan: t(`plan.${account.plan}`),
              email: account.email,
            }),
          }))}
        />
        <Text size="small" tone="faint">
          {t('newSession.otherAccount')}{' '}
          <TextLink to="/accounts">{t('newSession.accountsLink')}</TextLink>
        </Text>
      </Form>
    </Modal>
  )
}
