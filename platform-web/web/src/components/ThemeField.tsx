import { Monitor, Moon, Sun } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { SegmentedField } from '@/components/SegmentedField'
import { useMode } from '@/hooks/useMode'

export function ThemeField() {
  const { t } = useTranslation()
  const { theme, setTheme } = useMode()
  return (
    <SegmentedField
      label={t('theme.label')}
      value={theme}
      onValueChange={setTheme}
      segments={[
        { value: 'light', label: t('theme.light'), icon: Sun },
        { value: 'system', label: t('theme.system'), icon: Monitor },
        { value: 'dark', label: t('theme.dark'), icon: Moon },
      ]}
    />
  )
}
