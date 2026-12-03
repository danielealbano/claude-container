import { useNavigate } from '@tanstack/react-router'
import { TriangleAlert } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { AuthShell } from '@/components/AuthShell'
import { ModeSwitch } from '@/components/ModeSwitch'
import { Notice } from '@/components/Notice'
import { PageHeader } from '@/components/PageHeader'
import { Panel } from '@/components/Panel'
import { Text } from '@/components/Text'
import { Button } from '@/components/ui/button'
import { Wordmark } from '@/components/Wordmark'
import { useDemo } from '@/hooks/useDemo'

export function SignInPage() {
  const { t } = useTranslation()
  const { state, dispatch } = useDemo()
  const navigate = useNavigate()

  function signIn() {
    dispatch({ type: 'signIn' })
    void navigate({ to: '/projects' })
  }

  return (
    <AuthShell brand={<Wordmark />} actions={<ModeSwitch variant="icon" />}>
      <PageHeader title={t('signIn.headline')} description={t('signIn.lead')} />
      <Panel title={t('signIn.title')}>
        <Text>{t('signIn.text')}</Text>
        <Button variant="primary" wide onClick={signIn}>
          {t('signIn.microsoft')}
        </Button>
        <Button wide onClick={() => dispatch({ type: 'refuse' })}>
          {t('signIn.google')}
        </Button>
        {state.refused && (
          <Notice tone="attention" icon={TriangleAlert}>
            {t('signIn.refused')}
          </Notice>
        )}
        <Text size="small" tone="faint">
          {t('signIn.previewNote')}
        </Text>
      </Panel>
    </AuthShell>
  )
}
