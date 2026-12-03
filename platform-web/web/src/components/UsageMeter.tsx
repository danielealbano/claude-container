import { useTranslation } from 'react-i18next'

import { Meter } from '@/components/ui/meter'

interface UsageMeterProps {
  label: string
  fraction: number | null
  text?: string
}

export function UsageMeter({ label, fraction, text }: UsageMeterProps) {
  const { t } = useTranslation()
  if (fraction === null) {
    return (
      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-3 text-small">
          <span className="text-ink-2">{label}</span>
          <span className="font-medium text-ink">
            <span aria-hidden="true">{t('common.dash')}</span>
            <span className="sr-only">{t('common.unreadable')}</span>
            {text && ` ${text}`}
          </span>
        </div>
        <div className="h-3.5 border border-dashed border-ink-3" />
      </div>
    )
  }
  return (
    <Meter
      label={label}
      value={Math.min(fraction, 1)}
      valueText={
        text ?? t('units.percent', { value: Math.round(fraction * 100) })
      }
      tone={fraction >= 0.9 ? 'danger' : 'live'}
    />
  )
}
