import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Modal } from '@/components/Modal'
import { Terminal } from '@/components/Terminal'
import { TerminalKeys } from '@/components/TerminalKeys'
import { Button } from '@/components/ui/button'
import {
  newAccountEmail,
  type SignInTarget,
  toolTranscripts,
} from '@/features/accounts/signInTargets'
import { useDemo } from '@/hooks/useDemo'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import type { TerminalKeyName } from '@/lib/terminalKeys'
import { uniqueSlug } from '@/lib/slug'

interface TerminalDialogProps {
  target: SignInTarget | null
  onClose: () => void
}

export function TerminalDialog({ target, onClose }: TerminalDialogProps) {
  const { t } = useTranslation()
  const { state, dispatch } = useDemo()
  const touch = useMediaQuery('(pointer: coarse), (max-width: 1023px)')
  const [sent, setSent] = useState<TerminalKeyName | null>(null)
  const name =
    target?.kind === 'tool'
      ? t(`accounts.tools.${target.toolId}.name`)
      : t('accounts.claudeName')

  function finish() {
    if (target?.kind === 'tool') {
      dispatch({ type: 'setTool', toolId: target.toolId, signedIn: true })
    }
    if (target?.kind === 'claude' && target.accountId) {
      dispatch({
        type: 'setAccountLogin',
        accountId: target.accountId,
        loggedIn: true,
      })
    }
    if (target?.kind === 'claude' && !target.accountId) {
      dispatch({
        type: 'addAccount',
        account: {
          id: uniqueSlug(
            'added',
            state.accounts.map((account) => account.id),
          ),
          email: newAccountEmail(state.accounts.length),
          plan: 'team',
          weekUsage: null,
          fableUsage: null,
          loggedIn: true,
        },
      })
    }
    onClose()
  }

  return (
    <Modal
      open={target !== null}
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
      size="lg"
      title={t('terminalDialog.title', { name })}
      description={t('terminalDialog.description')}
      footnote={t('terminalDialog.footnote')}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            {t('common.cancel')}
          </Button>
          <Button variant="primary" onClick={finish}>
            {t('terminalDialog.finish')}
          </Button>
        </>
      }
    >
      <Terminal
        label={t('terminalDialog.terminal', { name })}
        title={t('terminalDialog.terminal', { name })}
        status={
          sent && t('session.keySent', { key: t(`terminalKeys.${sent}`) })
        }
        lines={
          target?.kind === 'tool'
            ? toolTranscripts[target.toolId]
            : [{ id: 'a', tone: 'dim', text: t('terminalDialog.connected') }]
        }
        keys={touch && <TerminalKeys onKey={setSent} />}
        className="min-h-64"
      />
    </Modal>
  )
}
