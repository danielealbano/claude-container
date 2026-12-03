import type { VariantProps } from 'class-variance-authority'
import { useTranslation } from 'react-i18next'

import { Meter } from '@/components/ui/meter'
import {
  meterTrackVariants,
  meterVariants,
} from '@/components/ui/meterVariants'
import { cn } from '@/lib/utils'

interface UsageMeterProps extends VariantProps<typeof meterVariants> {
  label: string
  fraction: number | null
  text?: string
}

export function UsageMeter({ label, fraction, text, size }: UsageMeterProps) {
  const { t } = useTranslation()
  if (fraction === null) {
    return (
      <div className={meterVariants({ size })}>
        <div className="flex items-baseline justify-between gap-2 text-small">
          <span className="truncate text-ink-2">{label}</span>
          <span className="font-medium whitespace-nowrap text-ink">
            <span aria-hidden="true">{t('common.dash')}</span>
            <span className="sr-only">{t('common.unreadable')}</span>
            {text && ` ${text}`}
          </span>
        </div>
        <div
          className={cn(
            meterTrackVariants({ size }),
            'border border-dashed border-ink-3',
          )}
        />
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
      size={size}
    />
  )
}
