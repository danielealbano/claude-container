import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import { Row } from '@/components/Row'
import { Button } from '@/components/ui/button'
import type { ToolId } from '@/demo/types'
import { toolsWithoutCommand } from '@/features/accounts/signInTargets'
import { useDemo } from '@/hooks/useDemo'

interface ToolRowProps {
  toolId: ToolId
  onSignIn: () => void
  children?: ReactNode
}

export function ToolRow({ toolId, onSignIn, children }: ToolRowProps) {
  const { t } = useTranslation()
  const { state, dispatch } = useDemo()
  const signedIn =
    state.tools.find((tool) => tool.id === toolId)?.signedIn ?? false
  const asked = toolsWithoutCommand.includes(toolId)
  return (
    <Row
      title={t(`accounts.tools.${toolId}.name`)}
      description={
        asked && !signedIn
          ? t('accounts.askedInSession')
          : t(`accounts.tools.${toolId}.text`)
      }
      trailing={
        <>
          {signedIn && (
            <Button
              size="row"
              onClick={() =>
                dispatch({ type: 'setTool', toolId, signedIn: false })
              }
            >
              {t('common.signOut')}
            </Button>
          )}
          {!signedIn && !asked && (
            <Button size="row" variant="primary" onClick={onSignIn}>
              {t('common.signIn')}
            </Button>
          )}
        </>
      }
    >
      {children}
    </Row>
  )
}
