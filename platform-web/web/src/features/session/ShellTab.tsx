import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { DataState } from '@/components/DataState'
import { Terminal } from '@/components/Terminal'
import { TerminalKeys } from '@/components/TerminalKeys'
import type { Session } from '@/demo/types'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import type { TerminalKeyName } from '@/lib/terminalKeys'

interface ShellTabProps {
  session: Session
}

export function ShellTab({ session }: ShellTabProps) {
  const { t } = useTranslation()
  const touch = useMediaQuery('(pointer: coarse), (max-width: 1023px)')
  const [sent, setSent] = useState<TerminalKeyName | null>(null)
  if (!session.container) {
    return <DataState empty={t('session.shellStopped')} />
  }
  return (
    <Terminal
      label={t('session.tabs.terminal')}
      title={t('session.shellTitle', { session: session.name })}
      status={sent && t('session.keySent', { key: t(`terminalKeys.${sent}`) })}
      lines={session.shell}
      prompt="$"
      keys={touch && <TerminalKeys onKey={setSent} />}
      className="min-h-[60dvh]"
    />
  )
}
