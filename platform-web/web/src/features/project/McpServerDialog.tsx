import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, useWatch } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { ChoiceCards } from '@/components/ChoiceCards'
import { Form } from '@/components/Form'
import { Modal } from '@/components/Modal'
import { TextField } from '@/components/TextField'
import { Button } from '@/components/ui/button'
import type { McpServer } from '@/demo/types'
import { mcpServerSchema } from '@/features/project/mcpServerForm'
import { useDemo } from '@/hooks/useDemo'
import { useNotify } from '@/hooks/useNotify'
import { uniqueSlug } from '@/lib/slug'

interface McpServerDialogProps {
  projectId: string
  server: McpServer | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function McpServerDialog({
  projectId,
  server,
  open,
  onOpenChange,
}: McpServerDialogProps) {
  const { t } = useTranslation()
  const { state, dispatch } = useDemo()
  const notify = useNotify()
  const form = useForm({
    resolver: zodResolver(mcpServerSchema),
    defaultValues: {
      name: server?.name ?? '',
      kind: server?.kind ?? ('remote' as const),
      address: server?.kind === 'remote' ? server.target : '',
      command: server?.kind === 'command' ? server.target : '',
    },
  })
  const kind = useWatch({ control: form.control, name: 'kind' })
  const errors = form.formState.errors

  const save = form.handleSubmit((values) => {
    const target = values.kind === 'remote' ? values.address : values.command
    const same = server?.kind === values.kind && server.target === target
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
        needsSignIn: same ? server.needsSignIn : values.kind === 'remote',
        signedIn: same ? server.signedIn : false,
      },
    })
    notify(t('mcpForm.saved', { name: values.name }))
    onOpenChange(false)
  })

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={server ? t('mcpForm.editTitle') : t('mcpForm.addTitle')}
      description={t('mcpForm.description')}
      footnote={t('mcpForm.footnote')}
      footer={
        <>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            {t('common.cancel')}
          </Button>
          <Button variant="primary" type="submit" form="mcp-server">
            {server ? t('common.save') : t('mcpForm.add')}
          </Button>
        </>
      }
    >
      <Form id="mcp-server" onSubmit={(event) => void save(event)}>
        <TextField
          id="mcp-server-name"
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
                  id="mcp-server-address"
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
                  id="mcp-server-command"
                  label={t('mcpForm.commandLine')}
                  placeholder="npx example-mcp-server"
                  error={errors.command && t('mcpForm.commandRequired')}
                  {...form.register('command')}
                />
              ),
            },
          ]}
        />
      </Form>
    </Modal>
  )
}
