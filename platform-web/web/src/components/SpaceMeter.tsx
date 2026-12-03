import type { VariantProps } from 'class-variance-authority'
import { useTranslation } from 'react-i18next'

import type { meterVariants } from '@/components/ui/meterVariants'
import { UsageMeter } from '@/components/UsageMeter'

interface SpaceMeterProps extends VariantProps<typeof meterVariants> {
  label: string
  usedGb: number | null
  capGb: number | null
}

export function SpaceMeter({ label, usedGb, capGb, size }: SpaceMeterProps) {
  const { t } = useTranslation()
  const short = size === 'sm'
  if (usedGb === null || capGb === null) {
    return (
      <UsageMeter
        label={label}
        fraction={null}
        text={short ? t('units.noLimitShort') : t('units.noLimit')}
        size={size}
      />
    )
  }
  return (
    <UsageMeter
      label={label}
      fraction={usedGb / capGb}
      text={t(short ? 'units.gbShort' : 'units.gbOf', {
        used: usedGb,
        cap: capGb,
      })}
      size={size}
    />
  )
}
