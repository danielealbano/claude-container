import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Panel } from '@/components/Panel'
import { Terminal } from '@/components/Terminal'
import { TerminalKeys } from '@/components/TerminalKeys'
import { sampleLines, sampleSessions } from '@/features/showcase/data'
import type { TerminalKeyName } from '@/lib/terminalKeys'

export function TerminalSection() {
  const { t } = useTranslation()
  const [sent, setSent] = useState<TerminalKeyName | null>(null)
  return (
    <Panel title={t('showcase.terminal.title')} className="md:col-span-2">
      <Terminal
        label={t('showcase.terminal.label')}
        title={sampleSessions[0]?.name ?? ''}
        status={
          sent && (
            <span>
              {t('showcase.terminal.sent', { key: t(`terminalKeys.${sent}`) })}
            </span>
          )
        }
        lines={sampleLines}
        keys={<TerminalKeys onKey={setSent} />}
      />
    </Panel>
  )
}
