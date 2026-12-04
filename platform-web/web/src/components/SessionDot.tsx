import { useTranslation } from 'react-i18next'

import { StatusDot } from '@/components/StatusDot'
import type { SessionState } from '@/demo/types'
import { sessionTones } from '@/lib/sessionTones'

interface SessionDotProps {
  state: SessionState
  labelled?: boolean
}

export function SessionDot({ state, labelled = false }: SessionDotProps) {
  const { t } = useTranslation()
  return (
    <StatusDot
      tone={sessionTones[state]}
      pulse={state === 'working'}
      label={labelled ? t(`sessionState.${state}`) : undefined}
    />
  )
}
