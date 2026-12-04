import { Moon, Sun } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { IconButton } from '@/components/IconButton'
import { useMode } from '@/hooks/useMode'

export function ModeSwitch() {
  const { t } = useTranslation()
  const { mode, setTheme } = useMode()
  const next = mode === 'dark' ? 'light' : 'dark'
  return (
    <IconButton
      icon={next === 'dark' ? Moon : Sun}
      label={t(`mode.${next}`)}
      onClick={() => setTheme(next)}
    />
  )
}
