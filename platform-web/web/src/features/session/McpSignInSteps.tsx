import { zodResolver } from '@hookform/resolvers/zod'
import { Check, ExternalLink } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'

import { AnchorButton } from '@/components/AnchorButton'
import { Cluster } from '@/components/Cluster'
import { Form } from '@/components/Form'
import { Icon } from '@/components/Icon'
import { Step } from '@/components/Step'
import { Steps } from '@/components/Steps'
import { Text } from '@/components/Text'
import { TextField } from '@/components/TextField'
import { Button } from '@/components/ui/button'
import type { McpServer } from '@/demo/types'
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

interface McpSignInStepsProps {
  server: McpServer
  onFinish: () => void
  onCancel: () => void
}

export function McpSignInSteps({
  server,
  onFinish,
  onCancel,
}: McpSignInStepsProps) {
  const { t } = useTranslation()
  const { dispatch } = useDemo()
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { address: '' },
  })

  const finish = form.handleSubmit(() => {
    dispatch({ type: 'finishMcpSignIn', serverId: server.id })
    onFinish()
  })

  return (
    <Form onSubmit={(event) => void finish(event)}>
      <Steps>
        <Step number={1} title={t('linkRequest.openTitle')}>
          <Text>{t('linkRequest.openText')}</Text>
          <Cluster>
            <AnchorButton
              variant="primary"
              href={signInPage}
              target="_blank"
              rel="noreferrer"
            >
              <Icon icon={ExternalLink} />
              {t('linkRequest.open')}
            </AnchorButton>
          </Cluster>
        </Step>
        <Step number={2} title={t('linkRequest.pasteTitle')}>
          <Text>{t('linkRequest.pasteText')}</Text>
          <TextField
            id={`sign-in-${server.id}-address`}
            label={t('linkRequest.address')}
            placeholder="http://localhost:53762/callback?code=…"
            error={
              form.formState.errors.address && t('linkRequest.addressInvalid')
            }
            {...form.register('address')}
          />
          <Cluster>
            <Button
              size="sm"
              onClick={() => form.setValue('address', exampleAddress)}
            >
              {t('linkRequest.example')}
            </Button>
          </Cluster>
        </Step>
      </Steps>
      <Cluster>
        <Button variant="primary" type="submit">
          <Icon icon={Check} />
          {t('linkRequest.finish')}
        </Button>
        <Button variant="ghost" onClick={onCancel}>
          {t('common.cancel')}
        </Button>
      </Cluster>
    </Form>
  )
}
