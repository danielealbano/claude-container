import { useTranslation } from 'react-i18next'

export function Wordmark() {
  const { t } = useTranslation()
  return (
    <span className="inline-flex min-h-12 items-center gap-2.5 text-body font-bold whitespace-nowrap">
      <span aria-hidden="true" className="inline-block size-3 bg-accent" />
      {t('app.name')}
    </span>
  )
}
