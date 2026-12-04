import { LogOut } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { AddButton } from '@/components/AddButton'
import { AddRow } from '@/components/AddRow'
import { Icon } from '@/components/Icon'
import { PageHeader } from '@/components/PageHeader'
import { Panel } from '@/components/Panel'
import { RowList } from '@/components/RowList'
import { Split } from '@/components/Split'
import { SwitchField } from '@/components/SwitchField'
import { Text } from '@/components/Text'
import { Button } from '@/components/ui/button'
import { remindDaysBefore } from '@/demo/selectors'
import { AccountRow } from '@/features/accounts/AccountRow'
import {
  newAccountEmail,
  type SignInTarget,
  toolOrder,
  toolTranscripts,
} from '@/features/accounts/signInTargets'
import { SignInTerminal } from '@/features/accounts/SignInTerminal'
import { ToolRow } from '@/features/accounts/ToolRow'
import { useDemo } from '@/hooks/useDemo'
import { useMode } from '@/hooks/useMode'
import { uniqueSlug } from '@/lib/slug'

export function AccountsPage() {
  const { t } = useTranslation()
  const { state, dispatch } = useDemo()
  const { mode, setMode } = useMode()
  const [target, setTarget] = useState<SignInTarget | null>(null)
  const close = () => setTarget(null)

  function finish() {
    if (target?.kind === 'tool') {
      dispatch({ type: 'setTool', toolId: target.toolId, signedIn: true })
    }
    if (target?.kind === 'claude' && target.accountId) {
      dispatch({
        type: 'setAccountLogin',
        accountId: target.accountId,
        loggedIn: true,
      })
    }
    if (target?.kind === 'claude' && !target.accountId) {
      dispatch({
        type: 'addAccount',
        account: {
          id: uniqueSlug(
            'added',
            state.accounts.map((account) => account.id),
          ),
          email: newAccountEmail(state.accounts.length),
          plan: 'team',
          weekUsage: null,
          fableUsage: null,
          loggedIn: true,
        },
      })
    }
    close()
  }

  const claudeTerminal = (
    <SignInTerminal
      name={t('accounts.claudeName')}
      lines={[{ id: 'a', tone: 'dim', text: t('signInTerminal.connected') }]}
      onFinish={finish}
      onCancel={close}
    />
  )

  return (
    <>
      <PageHeader
        title={t('accounts.title')}
        meta={
          <Text as="span" size="small">
            {state.user}
          </Text>
        }
        description={t('accounts.description')}
        actions={
          <Button onClick={() => dispatch({ type: 'signOut' })}>
            <Icon icon={LogOut} />
            {t('common.signOut')}
          </Button>
        }
      />
      <Split
        main={
          <>
            <Panel
              title={t('accounts.claude')}
              description={t('accounts.claudeText')}
              action={
                <AddButton
                  label={t('accounts.addClaude')}
                  onClick={() => setTarget({ kind: 'claude', accountId: null })}
                />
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
                  >
                    {target?.kind === 'claude' &&
                      target.accountId === account.id &&
                      claudeTerminal}
                  </AccountRow>
                ))}
                {target?.kind === 'claude' && target.accountId === null && (
                  <AddRow title={t('accounts.newClaude')}>
                    {claudeTerminal}
                  </AddRow>
                )}
              </RowList>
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
                  >
                    {target?.kind === 'tool' && target.toolId === toolId && (
                      <SignInTerminal
                        name={t(`accounts.tools.${toolId}.name`)}
                        lines={toolTranscripts[toolId]}
                        onFinish={finish}
                        onCancel={close}
                      />
                    )}
                  </ToolRow>
                ))}
              </RowList>
            </Panel>
          </>
        }
        aside={
          <Panel title={t('accounts.preferences')}>
            <SwitchField
              label={t('mode.dark')}
              checked={mode === 'dark'}
              onCheckedChange={(dark) => setMode(dark ? 'dark' : 'light')}
            />
            <SwitchField
              label={t('accounts.remind', { count: remindDaysBefore })}
              description={t('accounts.remindText')}
              checked={state.remind}
              onCheckedChange={(remind) =>
                dispatch({ type: 'setRemind', remind })
              }
            />
          </Panel>
        }
      />
    </>
  )
}
