import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import { Columns } from '@/components/Columns'
import { Row } from '@/components/Row'
import { StatList } from '@/components/StatList'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { UsageMeter } from '@/components/UsageMeter'
import type { ClaudeAccount } from '@/demo/types'
import { useDemo } from '@/hooks/useDemo'

interface AccountRowProps {
  account: ClaudeAccount
  onLogIn: () => void
  children?: ReactNode
}

export function AccountRow({ account, onLogIn, children }: AccountRowProps) {
  const { t } = useTranslation()
  const { dispatch } = useDemo()
  return (
    <Row
      title={account.email}
      description={
        <StatList>
          {t(`plan.${account.plan}`)}
          {!account.loggedIn && (
            <Badge tone="attention" wrap>
              {t('accounts.loggedOut')}
            </Badge>
          )}
        </StatList>
      }
      trailing={
        account.loggedIn ? (
          <Button
            size="row"
            onClick={() =>
              dispatch({
                type: 'setAccountLogin',
                accountId: account.id,
                loggedIn: false,
              })
            }
          >
            {t('accounts.logOut')}
          </Button>
        ) : (
          <Button size="row" variant="primary" onClick={onLogIn}>
            {t('accounts.logIn')}
          </Button>
        )
      }
    >
      <Columns>
        <UsageMeter
          size="sm"
          label={t('accounts.week')}
          fraction={account.loggedIn ? account.weekUsage : null}
        />
        <UsageMeter
          size="sm"
          label={t('accounts.fable')}
          fraction={account.loggedIn ? account.fableUsage : null}
        />
      </Columns>
      {children}
    </Row>
  )
}
