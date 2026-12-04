import { zodResolver } from '@hookform/resolvers/zod'
import { Check } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'

import { Cluster } from '@/components/Cluster'
import { Form } from '@/components/Form'
import { Icon } from '@/components/Icon'
import { TextField } from '@/components/TextField'
import { Button } from '@/components/ui/button'
import type { McpServer } from '@/demo/types'
import { useDemo } from '@/hooks/useDemo'

const schema = z.object({ token: z.string().trim().min(1) })

interface McpTokenFormProps {
  server: McpServer
  onFinish: () => void
  onCancel: () => void
}

export function McpTokenForm({
  server,
  onFinish,
  onCancel,
}: McpTokenFormProps) {
  const { t } = useTranslation()
  const { dispatch } = useDemo()
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { token: '' },
  })

  const save = form.handleSubmit(() => {
    dispatch({ type: 'finishMcpSignIn', serverId: server.id })
    onFinish()
  })

  return (
    <Form onSubmit={(event) => void save(event)}>
      <TextField
        id={`token-${server.id}`}
        type="password"
        autoComplete="off"
        label={t('mcpToken.label', { name: server.name })}
        hint={t('mcpToken.hint')}
        error={form.formState.errors.token && t('mcpToken.required')}
        {...form.register('token')}
      />
      <Cluster>
        <Button variant="primary" type="submit">
          <Icon icon={Check} />
          {t('mcpToken.save')}
        </Button>
        <Button variant="ghost" onClick={onCancel}>
          {t('common.cancel')}
        </Button>
      </Cluster>
    </Form>
  )
}
