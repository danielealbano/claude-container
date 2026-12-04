import { Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { ActionMenu, type MenuAction } from '@/components/ActionMenu'
import { AddButton } from '@/components/AddButton'
import { AddRow } from '@/components/AddRow'
import { Cluster } from '@/components/Cluster'
import { DataState } from '@/components/DataState'
import { Panel } from '@/components/Panel'
import { Row } from '@/components/Row'
import { RowAnchor } from '@/components/RowAnchor'
import { RowList } from '@/components/RowList'
import { SessionDot } from '@/components/SessionDot'
import { TextField } from '@/components/TextField'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  sampleAddress,
  sampleCommand,
  sampleSessions,
} from '@/features/showcase/data'
import { useNotify } from '@/hooks/useNotify'

export function ListsSection() {
  const { t } = useTranslation()
  const notify = useNotify()
  const [adding, setAdding] = useState(false)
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
      action={
        !adding && (
          <AddButton
            label={t('showcase.lists.add')}
            onClick={() => setAdding(true)}
          />
        )
      }
    >
      <RowList>
        {adding && (
          <AddRow title={t('showcase.lists.new')}>
            <TextField
              id="showcase-new-server"
              label={t('showcase.lists.name')}
            />
            <Cluster>
              <Button variant="primary" onClick={() => setAdding(false)}>
                {t('showcase.lists.add')}
              </Button>
              <Button variant="ghost" onClick={() => setAdding(false)}>
                {t('common.cancel')}
              </Button>
            </Cluster>
          </AddRow>
        )}
        <Row
          title="posthog"
          description={
            <Badge tone="attention" wrap>
              {t('showcase.lists.required')}
            </Badge>
          }
          trailing={
            <Button size="row" variant="primary">
              {t('showcase.buttons.signIn')}
            </Button>
          }
        />
        <Row
          title="figma"
          trailing={<Button size="row">{t('showcase.buttons.signOut')}</Button>}
        />
        <Row
          title="docs"
          description={t('showcase.lists.remote', { address: sampleAddress })}
          trailing={
            <ActionMenu label={t('showcase.buttons.more')} actions={actions} />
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
      <DataState empty={t('showcase.lists.empty')} />
    </Panel>
  )
}
