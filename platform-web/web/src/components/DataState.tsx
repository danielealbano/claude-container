import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import { Text } from '@/components/Text'

interface DataStateProps {
  loading?: boolean
  error?: boolean
  empty?: string
  children?: ReactNode
}

export function DataState({ loading, error, empty, children }: DataStateProps) {
  const { t } = useTranslation()
  if (error) {
    return (
      <div role="alert" className="py-8 text-center">
        <Text tone="danger" weight="strong">
          {t('dataState.error')}
        </Text>
      </div>
    )
  }
  if (loading) {
    return (
      <div role="status" className="py-8 text-center motion-safe:animate-pulse">
        <Text>{t('dataState.loading')}</Text>
      </div>
    )
  }
  if (empty) {
    return (
      <div className="rounded-edge border border-dashed border-ink-3 px-4 py-6 text-center">
        <Text>{empty}</Text>
      </div>
    )
  }
  return <>{children}</>
}
