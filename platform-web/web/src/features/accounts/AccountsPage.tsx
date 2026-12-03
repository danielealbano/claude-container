import { Plus } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Icon } from '@/components/Icon'
import { PageHeader } from '@/components/PageHeader'
import { Panel } from '@/components/Panel'
import { RowList } from '@/components/RowList'
import { SwitchField } from '@/components/SwitchField'
import { Text } from '@/components/Text'
import { Button } from '@/components/ui/button'
import { remindDaysBefore } from '@/demo/selectors'
import { AccountRow } from '@/features/accounts/AccountRow'
import { type SignInTarget, toolOrder } from '@/features/accounts/signInTargets'
import { TerminalDialog } from '@/features/accounts/TerminalDialog'
import { ToolRow } from '@/features/accounts/ToolRow'
import { useDemo } from '@/hooks/useDemo'

export function AccountsPage() {
  const { t } = useTranslation()
  const { state, dispatch } = useDemo()
  const [target, setTarget] = useState<SignInTarget | null>(null)
  return (
    <>
      <PageHeader
        title={t('accounts.title')}
        description={t('accounts.description')}
      />
      <Panel
        title={t('accounts.claude')}
        description={t('accounts.claudeText')}
        action={
          <Button
            size="sm"
            onClick={() => setTarget({ kind: 'claude', accountId: null })}
          >
            <Icon icon={Plus} />
            {t('accounts.addClaude')}
          </Button>
        }
      >
        <RowList>
          {state.accounts.map((account) => (
            <AccountRow
              key={account.id}
              account={account}
              onLogIn={() =>
                setTarget({ kind: 'claude', accountId: account.id })
              }
            />
          ))}
        </RowList>
        <Text size="small" tone="faint">
          {t('session.dashNote')}
        </Text>
      </Panel>
      <Panel
        title={t('accounts.toolsTitle')}
        description={t('accounts.toolsText')}
      >
        <RowList>
          {toolOrder.map((toolId) => (
            <ToolRow
              key={toolId}
              toolId={toolId}
              onSignIn={() => setTarget({ kind: 'tool', toolId })}
            />
          ))}
        </RowList>
      </Panel>
      <Panel title={t('accounts.remindersTitle')}>
        <SwitchField
          label={t('accounts.remind', { count: remindDaysBefore })}
          description={t('accounts.remindText')}
          checked={state.remind}
          onCheckedChange={(remind) => dispatch({ type: 'setRemind', remind })}
        />
      </Panel>
      <TerminalDialog target={target} onClose={() => setTarget(null)} />
    </>
  )
}
