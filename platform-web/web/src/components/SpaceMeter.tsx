import { useTranslation } from 'react-i18next'

import { UsageMeter } from '@/components/UsageMeter'

interface SpaceMeterProps {
  label: string
  usedGb: number | null
  capGb: number | null
}

export function SpaceMeter({ label, usedGb, capGb }: SpaceMeterProps) {
  const { t } = useTranslation()
  if (usedGb === null || capGb === null) {
    return (
      <UsageMeter label={label} fraction={null} text={t('units.noLimit')} />
    )
  }
  return (
    <UsageMeter
      label={label}
      fraction={usedGb / capGb}
      text={t('units.gbOf', { used: usedGb, cap: capGb })}
    />
  )
}
