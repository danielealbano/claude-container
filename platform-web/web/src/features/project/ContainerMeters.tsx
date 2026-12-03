import { useTranslation } from 'react-i18next'

import { Text } from '@/components/Text'
import { UsageMeter } from '@/components/UsageMeter'
import { useDemo } from '@/hooks/useDemo'

interface ContainerMetersProps {
  projectId: string
}

export function ContainerMeters({ projectId }: ContainerMetersProps) {
  const { t } = useTranslation()
  const { state } = useDemo()
  const container = state.containers.find(
    (entry) => entry.projectId === projectId,
  )
  if (!container?.running) {
    return <Text size="small">{t('container.stoppedText')}</Text>
  }
  return (
    <>
      <UsageMeter
        label={t('container.cpu')}
        fraction={container.cpuUsed / container.cpuCap}
        text={t('units.cores', {
          used: container.cpuUsed,
          cap: container.cpuCap,
        })}
      />
      <UsageMeter
        label={t('container.memory')}
        fraction={container.memoryUsedGb / container.memoryCapGb}
        text={t('units.gbOf', {
          used: container.memoryUsedGb,
          cap: container.memoryCapGb,
        })}
      />
    </>
  )
}
