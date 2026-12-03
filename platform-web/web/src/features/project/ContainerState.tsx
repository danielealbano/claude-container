import { useTranslation } from 'react-i18next'

import { StatusDot } from '@/components/StatusDot'
import { Badge } from '@/components/ui/badge'

interface ContainerStateProps {
  running: boolean
}

export function ContainerState({ running }: ContainerStateProps) {
  const { t } = useTranslation()
  return (
    <Badge tone={running ? 'live' : 'neutral'}>
      <StatusDot pulse={running} />
      {running ? t('container.running') : t('container.stopped')}
    </Badge>
  )
}
