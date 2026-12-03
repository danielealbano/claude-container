import { useTranslation } from 'react-i18next'

import { Tag } from '@/components/Tag'
import { Text } from '@/components/Text'
import { useDemo } from '@/hooks/useDemo'

interface AccountLabelProps {
  accountId: string
}

export function AccountLabel({ accountId }: AccountLabelProps) {
  const { t } = useTranslation()
  const { state } = useDemo()
  const account = state.accounts.find((entry) => entry.id === accountId)
  if (!account) {
    return (
      <Text as="span" size="small">
        {t('common.dash')}
      </Text>
    )
  }
  return (
    <>
      <Tag>{t(`plan.${account.plan}`)}</Tag>
      <Text as="span" size="small">
        {account.email}
      </Text>
    </>
  )
}
