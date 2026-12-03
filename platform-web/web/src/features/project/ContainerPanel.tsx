import { ListTree, Power } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Cluster } from '@/components/Cluster'
import { Icon } from '@/components/Icon'
import { Panel } from '@/components/Panel'
import { Text } from '@/components/Text'
import { Button } from '@/components/ui/button'
import { ContainerMeters } from '@/features/project/ContainerMeters'
import { ContainerState } from '@/features/project/ContainerState'
import { ProcessesDialog } from '@/features/project/ProcessesDialog'
import { useDemo } from '@/hooks/useDemo'

interface ContainerPanelProps {
  projectId: string
}

export function ContainerPanel({ projectId }: ContainerPanelProps) {
  const { t } = useTranslation()
  const { state, dispatch } = useDemo()
  const [listing, setListing] = useState(false)
  const container = state.containers.find(
    (entry) => entry.projectId === projectId,
  )
  const running = container?.running ?? false

  return (
    <Panel
      title={t('container.title')}
      description={t('container.text')}
      action={<ContainerState running={running} />}
    >
      {running ? (
        <>
          <ContainerMeters projectId={projectId} />
          <Cluster>
            <Button onClick={() => setListing(true)}>
              <Icon icon={ListTree} />
              {t('container.processes')}
            </Button>
            <Button
              variant="danger"
              onClick={() => dispatch({ type: 'stopContainer', projectId })}
            >
              <Icon icon={Power} />
              {t('container.stop')}
            </Button>
          </Cluster>
          <Text size="small" tone="faint">
            {t('container.note')}
          </Text>
        </>
      ) : (
        <Text>
          {container ? t('container.stoppedText') : t('container.none')}
        </Text>
      )}
      <ProcessesDialog
        projectId={projectId}
        open={listing}
        onOpenChange={setListing}
      />
    </Panel>
  )
}
