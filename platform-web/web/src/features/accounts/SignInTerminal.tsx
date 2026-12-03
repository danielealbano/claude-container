import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Cluster } from '@/components/Cluster'
import { Terminal, type TerminalLine } from '@/components/Terminal'
import { TerminalKeys } from '@/components/TerminalKeys'
import { Text } from '@/components/Text'
import { Button } from '@/components/ui/button'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import type { TerminalKeyName } from '@/lib/terminalKeys'

interface SignInTerminalProps {
  name: string
  lines: TerminalLine[]
  onFinish: () => void
  onCancel: () => void
}

export function SignInTerminal({
  name,
  lines,
  onFinish,
  onCancel,
}: SignInTerminalProps) {
  const { t } = useTranslation()
  const touch = useMediaQuery('(pointer: coarse), (max-width: 1023px)')
  const [sent, setSent] = useState<TerminalKeyName | null>(null)
  return (
    <>
      <Text size="small">{t('signInTerminal.text')}</Text>
      <Terminal
        label={t('signInTerminal.terminal', { name })}
        title={t('signInTerminal.terminal', { name })}
        status={
          sent && t('session.keySent', { key: t(`terminalKeys.${sent}`) })
        }
        lines={lines}
        keys={touch && <TerminalKeys onKey={setSent} />}
        className="min-h-56"
      />
      <Cluster>
        <Button variant="primary" onClick={onFinish}>
          {t('signInTerminal.finish')}
        </Button>
        <Button variant="ghost" onClick={onCancel}>
          {t('common.cancel')}
        </Button>
      </Cluster>
    </>
  )
}
