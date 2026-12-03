import { Info, KeyRound } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { AvatarStack } from '@/components/AvatarStack'
import { Cluster } from '@/components/Cluster'
import { Notice } from '@/components/Notice'
import { Panel } from '@/components/Panel'
import { SessionStateBadge } from '@/components/SessionStateBadge'
import { Tag } from '@/components/Tag'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  sampleMembers,
  sampleProject,
  sessionStates,
} from '@/features/showcase/data'

export function StatusSection() {
  const { t } = useTranslation()
  return (
    <Panel title={t('showcase.status.title')}>
      <Cluster>
        {sessionStates.map((state) => (
          <SessionStateBadge key={state} state={state} />
        ))}
      </Cluster>
      <Cluster>
        <Badge>{t('showcase.status.archived')}</Badge>
        <Badge tone="danger">{t('showcase.status.failed')}</Badge>
        <Tag>{sampleProject}</Tag>
        <AvatarStack
          label={t('showcase.status.members')}
          names={sampleMembers}
        />
      </Cluster>
      <Notice
        tone="attention"
        icon={KeyRound}
        actions={
          <Button variant="primary" size="sm">
            {t('showcase.status.open')}
          </Button>
        }
      >
        {t('showcase.status.attention')}
      </Notice>
      <Notice icon={Info}>{t('showcase.status.info')}</Notice>
    </Panel>
  )
}
