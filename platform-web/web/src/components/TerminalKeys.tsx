import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CornerDownLeft,
  type LucideIcon,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { TerminalKey } from '@/components/TerminalKey'
import { type TerminalKeyName, terminalKeyNames } from '@/lib/terminalKeys'

const icons: Partial<Record<TerminalKeyName, LucideIcon>> = {
  left: ArrowLeft,
  up: ArrowUp,
  down: ArrowDown,
  right: ArrowRight,
  enter: CornerDownLeft,
}

interface TerminalKeysProps {
  onKey: (key: TerminalKeyName) => void
}

export function TerminalKeys({ onKey }: TerminalKeysProps) {
  const { t } = useTranslation()
  return (
    <div
      role="group"
      aria-label={t('terminalKeys.label')}
      className="grid grid-cols-4 gap-1.5 border-t border-term-line bg-term-raised p-2 sm:grid-cols-8"
    >
      {terminalKeyNames.map((name) => (
        <TerminalKey
          key={name}
          label={t(`terminalKeys.${name}`)}
          icon={icons[name]}
          onPress={() => onKey(name)}
        />
      ))}
    </div>
  )
}
