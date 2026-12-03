import { Folder, Info, KeyRound, SquareTerminal, Users } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Cluster } from '@/components/Cluster'
import { Notice } from '@/components/Notice'
import { Panel } from '@/components/Panel'
import { QuickMark } from '@/components/QuickMark'
import { SessionStateBadge } from '@/components/SessionStateBadge'
import { SharedMark } from '@/components/SharedMark'
import { Stat } from '@/components/Stat'
import { StatList } from '@/components/StatList'
import { Tag } from '@/components/Tag'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  sampleFolder,
  sampleProject,
  sessionStates,
} from '@/features/showcase/data'
import { useNotify } from '@/hooks/useNotify'

export function StatusSection() {
  const { t } = useTranslation()
  const notify = useNotify()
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
        <SharedMark label={t('showcase.nav.shared')} />
        <QuickMark label={t('showcase.nav.quickDefault')} />
      </Cluster>
      <StatList>
        <Stat icon={Users} label={t('showcase.status.members')}>
          3
        </Stat>
        <Stat icon={SquareTerminal} label={t('showcase.status.sessions')}>
          4
        </Stat>
        <Stat icon={Folder} label={t('showcase.forms.folder')}>
          {sampleFolder}
        </Stat>
      </StatList>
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
      <Cluster>
        <Button onClick={() => notify(t('showcase.status.noticeText'))}>
          {t('showcase.status.notice')}
        </Button>
      </Cluster>
    </Panel>
  )
}
