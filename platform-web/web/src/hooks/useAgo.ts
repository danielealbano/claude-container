import { useTranslation } from 'react-i18next'

import { minutesSince } from '@/demo/time'

export function useAgo() {
  const { t } = useTranslation()
  return (iso: string): string => {
    const minutes = minutesSince(iso)
    if (minutes < 1) return t('time.now')
    if (minutes < 60) return t('time.minutes', { count: minutes })
    const hours = Math.round(minutes / 60)
    if (hours < 24) return t('time.hours', { count: hours })
    return t('time.days', { count: Math.floor(hours / 24) })
  }
}
