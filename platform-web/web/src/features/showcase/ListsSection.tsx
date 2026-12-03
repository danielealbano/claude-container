import { Pencil, Trash2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { ActionMenu, type MenuAction } from '@/components/ActionMenu'
import { DataState } from '@/components/DataState'
import { Panel } from '@/components/Panel'
import { Row } from '@/components/Row'
import { RowAnchor } from '@/components/RowAnchor'
import { RowList } from '@/components/RowList'
import { SessionDot } from '@/components/SessionDot'
import { Badge } from '@/components/ui/badge'
import {
  sampleAddress,
  sampleCommand,
  sampleSessions,
} from '@/features/showcase/data'
import { useNotify } from '@/hooks/useNotify'

export function ListsSection() {
  const { t } = useTranslation()
  const notify = useNotify()
  const actions: MenuAction[] = [
    {
      id: 'edit',
      label: t('showcase.buttons.edit'),
      icon: Pencil,
      onSelect: () => notify(t('showcase.buttons.edit')),
    },
    {
      id: 'remove',
      label: t('showcase.buttons.remove'),
      icon: Trash2,
      danger: true,
      onSelect: () => notify(t('showcase.buttons.remove')),
    },
  ]
  return (
    <Panel
      title={t('showcase.lists.title')}
      description={t('showcase.lists.description')}
    >
      <RowList>
        {sampleSessions.map((session) => (
          <RowAnchor
            key={session.name}
            href="#components"
            leading={<SessionDot state={session.state} />}
            heading={session.name}
            description={t('showcase.lists.meta', {
              state: t(`sessionState.${session.state}`),
              folder: session.folder,
            })}
          />
        ))}
      </RowList>
      <RowList>
        <Row
          title="posthog"
          description={t('showcase.lists.remote', { address: sampleAddress })}
          trailing={
            <>
              <Badge tone="live">{t('showcase.lists.signedIn')}</Badge>
              <ActionMenu
                label={t('showcase.buttons.more')}
                actions={actions}
              />
            </>
          }
        />
        <Row
          title="lint"
          description={t('showcase.lists.command', { command: sampleCommand })}
          trailing={
            <ActionMenu label={t('showcase.buttons.more')} actions={actions} />
          }
        />
      </RowList>
      <DataState empty={t('showcase.lists.empty')} />
    </Panel>
  )
}
