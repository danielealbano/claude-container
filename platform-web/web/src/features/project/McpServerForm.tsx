import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, useWatch } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { ChoiceCards } from '@/components/ChoiceCards'
import { Cluster } from '@/components/Cluster'
import { Form } from '@/components/Form'
import { TextField } from '@/components/TextField'
import { Button } from '@/components/ui/button'
import type { McpServer } from '@/demo/types'
import { mcpServerSchema } from '@/features/project/mcpServerForm'
import { useDemo } from '@/hooks/useDemo'
import { useNotify } from '@/hooks/useNotify'
import { uniqueSlug } from '@/lib/slug'

interface McpServerFormProps {
  projectId: string
  server?: McpServer
  onDone: () => void
}

export function McpServerForm({
  projectId,
  server,
  onDone,
}: McpServerFormProps) {
  const { t } = useTranslation()
  const { state, dispatch } = useDemo()
  const notify = useNotify()
  const fieldId = `mcp-server-${server?.id ?? 'new'}`
  const form = useForm({
    resolver: zodResolver(mcpServerSchema),
    defaultValues: {
      name: server?.name ?? '',
      kind: server?.kind ?? ('remote' as const),
      auth: server?.auth ?? ('oauth' as const),
      address: server?.kind === 'remote' ? server.target : '',
      command: server?.kind === 'command' ? server.target : '',
    },
  })
  const kind = useWatch({ control: form.control, name: 'kind' })
  const auth = useWatch({ control: form.control, name: 'auth' })
  const errors = form.formState.errors

  const save = form.handleSubmit((values) => {
    const target = values.kind === 'remote' ? values.address : values.command
    const same =
      server?.kind === values.kind &&
      server.target === target &&
      server.auth === values.auth
    dispatch({
      type: 'saveMcpServer',
      server: {
        id:
          server?.id ??
          uniqueSlug(
            `${projectId}-${values.name}`,
            state.mcpServers.map((entry) => entry.id),
          ),
        projectId,
        name: values.name,
        kind: values.kind,
        target,
        auth: values.auth,
        needsSignIn: same
          ? server.needsSignIn
          : values.auth === 'token' || values.kind === 'remote',
        signedIn: same ? server.signedIn : false,
        failed: same ? server.failed : false,
      },
    })
    notify(t('mcpForm.saved', { name: values.name }))
    onDone()
  })

  return (
    <Form onSubmit={(event) => void save(event)}>
      <TextField
        id={`${fieldId}-name`}
        label={t('mcpForm.name')}
        hint={t('mcpForm.nameHint')}
        error={errors.name && t('mcpForm.nameRequired')}
        {...form.register('name')}
      />
      <ChoiceCards
        legend={t('mcpForm.kind')}
        value={kind}
        onValueChange={(next) => form.setValue('kind', next)}
        choices={[
          {
            value: 'remote',
            label: t('mcpForm.remote'),
            description: t('mcpForm.remoteText'),
            content: (
              <TextField
                id={`${fieldId}-address`}
                label={t('mcpForm.address')}
                placeholder="https://mcp.example.com/mcp"
                error={errors.address && t('mcpForm.addressInvalid')}
                {...form.register('address')}
              />
            ),
          },
          {
            value: 'command',
            label: t('mcpForm.command'),
            description: t('mcpForm.commandText'),
            content: (
              <TextField
                id={`${fieldId}-command`}
                label={t('mcpForm.commandLine')}
                placeholder="npx example-mcp-server"
                error={errors.command && t('mcpForm.commandRequired')}
                {...form.register('command')}
              />
            ),
          },
        ]}
      />
      <ChoiceCards
        legend={t('mcpForm.auth')}
        value={auth}
        onValueChange={(next) => form.setValue('auth', next)}
        choices={[
          {
            value: 'oauth',
            label: t('mcpForm.oauth'),
            description: t('mcpForm.oauthText'),
          },
          {
            value: 'token',
            label: t('mcpForm.token'),
            description: t('mcpForm.tokenText'),
          },
        ]}
      />
      <Cluster>
        <Button variant="primary" type="submit">
          {server ? t('common.save') : t('mcpForm.add')}
        </Button>
        <Button variant="ghost" onClick={onDone}>
          {t('common.cancel')}
        </Button>
      </Cluster>
    </Form>
  )
}
