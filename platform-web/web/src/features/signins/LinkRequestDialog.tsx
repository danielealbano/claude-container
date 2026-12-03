import { zodResolver } from '@hookform/resolvers/zod'
import { Check, ExternalLink } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'

import { AnchorButton } from '@/components/AnchorButton'
import { Form } from '@/components/Form'
import { Icon } from '@/components/Icon'
import { Modal } from '@/components/Modal'
import { Step } from '@/components/Step'
import { Steps } from '@/components/Steps'
import { Text } from '@/components/Text'
import { TextField } from '@/components/TextField'
import { Button } from '@/components/ui/button'
import { useDemo } from '@/hooks/useDemo'

const exampleAddress =
  'http://localhost:53762/callback?code=example&state=example'
const signInPage = 'https://example.com/'

const schema = z.object({
  address: z
    .string()
    .trim()
    .regex(/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//),
})

interface LinkRequestDialogProps {
  serverId: string | null
  onClose: () => void
}

export function LinkRequestDialog({
  serverId,
  onClose,
}: LinkRequestDialogProps) {
  const { t } = useTranslation()
  const { state, dispatch } = useDemo()
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { address: '' },
  })
  const server = state.mcpServers.find((entry) => entry.id === serverId)

  function close() {
    form.reset()
    onClose()
  }

  const finish = form.handleSubmit(() => {
    if (server) dispatch({ type: 'finishMcpSignIn', serverId: server.id })
    close()
  })

  return (
    <Modal
      open={server !== undefined}
      onOpenChange={(open) => {
        if (!open) close()
      }}
      title={t('linkRequest.title', { server: server?.name })}
      description={t('linkRequest.description', {
        server: server?.name,
        project: server?.projectId,
      })}
      footnote={t('linkRequest.footnote')}
      footer={
        <>
          <Button variant="ghost" onClick={close}>
            {t('common.cancel')}
          </Button>
          <Button variant="primary" type="submit" form="link-request">
            <Icon icon={Check} />
            {t('linkRequest.finish')}
          </Button>
        </>
      }
    >
      <Form id="link-request" onSubmit={(event) => void finish(event)}>
        <Steps>
          <Step number={1} title={t('linkRequest.openTitle')}>
            <Text>{t('linkRequest.openText')}</Text>
            <AnchorButton
              variant="primary"
              href={signInPage}
              target="_blank"
              rel="noreferrer"
            >
              <Icon icon={ExternalLink} />
              {t('linkRequest.open')}
            </AnchorButton>
          </Step>
          <Step number={2} title={t('linkRequest.pasteTitle')}>
            <Text>{t('linkRequest.pasteText')}</Text>
            <TextField
              id="link-request-address"
              label={t('linkRequest.address')}
              placeholder="http://localhost:53762/callback?code=…"
              error={
                form.formState.errors.address && t('linkRequest.addressInvalid')
              }
              {...form.register('address')}
            />
            <Button
              size="sm"
              variant="ghost"
              onClick={() => form.setValue('address', exampleAddress)}
            >
              {t('linkRequest.example')}
            </Button>
          </Step>
        </Steps>
      </Form>
    </Modal>
  )
}
