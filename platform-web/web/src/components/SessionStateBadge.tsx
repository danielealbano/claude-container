import { useTranslation } from 'react-i18next'

import { StatusDot } from '@/components/StatusDot'
import { Badge } from '@/components/ui/badge'
import type { SessionState } from '@/demo/types'
import { sessionTones } from '@/lib/sessionTones'

interface SessionStateBadgeProps {
  state: SessionState
}

export function SessionStateBadge({ state }: SessionStateBadgeProps) {
  const { t } = useTranslation()
  return (
    <Badge tone={sessionTones[state]}>
      <StatusDot pulse={state === 'working'} />
      {t(`sessionState.${state}`)}
    </Badge>
  )
}
