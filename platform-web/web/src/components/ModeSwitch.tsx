import { cva, type VariantProps } from 'class-variance-authority'
import { Moon, Sun } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Icon } from '@/components/Icon'
import { sidebarItem } from '@/components/sidebarItem'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { useMode } from '@/hooks/useMode'

const switchVariants = cva('', {
  variants: {
    variant: {
      row: sidebarItem,
      icon: buttonVariants({ variant: 'ghost', size: 'iconSm' }),
    },
  },
  defaultVariants: { variant: 'row' },
})

const labelVariants = cva('', {
  variants: { variant: { row: '', icon: 'sr-only' } },
  defaultVariants: { variant: 'row' },
})

type ModeSwitchProps = VariantProps<typeof switchVariants>

export function ModeSwitch({ variant }: ModeSwitchProps) {
  const { t } = useTranslation()
  const { mode, setMode } = useMode()
  const next = mode === 'dark' ? 'light' : 'dark'
  return (
    <button
      type="button"
      onClick={() => setMode(next)}
      className={switchVariants({ variant })}
    >
      <Icon icon={next === 'dark' ? Moon : Sun} />
      <span className={labelVariants({ variant })}>{t(`mode.${next}`)}</span>
    </button>
  )
}
