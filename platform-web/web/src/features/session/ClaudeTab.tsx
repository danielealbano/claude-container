import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Terminal } from '@/components/Terminal'
import { TerminalKeys } from '@/components/TerminalKeys'
import type { Project, Session } from '@/demo/types'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import type { TerminalKeyName } from '@/lib/terminalKeys'

interface ClaudeTabProps {
  project: Project
  session: Session
}

export function ClaudeTab({ project, session }: ClaudeTabProps) {
  const { t } = useTranslation()
  const touch = useMediaQuery('(pointer: coarse), (max-width: 1023px)')
  const [sent, setSent] = useState<TerminalKeyName | null>(null)
  const stopped = session.state === 'stopped'
  return (
    <Terminal
      label={t('session.tabs.claude')}
      title={t('session.terminalTitle', {
        project: project.name,
        session: session.name,
      })}
      status={
        stopped
          ? t('sessionState.stopped')
          : sent
            ? t('session.keySent', { key: t(`terminalKeys.${sent}`) })
            : t('session.remoteOn')
      }
      lines={session.transcript}
      cursor={!stopped}
      keys={touch && !stopped && <TerminalKeys onKey={setSent} />}
      className="min-h-[60dvh]"
    />
  )
}
