import { Pencil, Plus, Power, Settings, Trash2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { ActionMenu } from '@/components/ActionMenu'
import { Cluster } from '@/components/Cluster'
import { Icon } from '@/components/Icon'
import { Panel } from '@/components/Panel'
import { TextAnchor } from '@/components/TextAnchor'
import { Button } from '@/components/ui/button'
import { useNotify } from '@/hooks/useNotify'

export function ButtonsSection() {
  const { t } = useTranslation()
  const notify = useNotify()
  return (
    <Panel title={t('showcase.buttons.title')} gap="md">
      <Cluster>
        <Button variant="primary">
          <Icon icon={Plus} />
          {t('showcase.buttons.primary')}
        </Button>
        <Button>
          <Icon icon={Pencil} />
          {t('showcase.buttons.secondary')}
        </Button>
        <Button variant="ghost">{t('showcase.buttons.ghost')}</Button>
        <Button variant="danger">
          <Icon icon={Power} />
          {t('showcase.buttons.danger')}
        </Button>
      </Cluster>
      <Cluster>
        <Button variant="primary" disabled>
          {t('showcase.buttons.disabled')}
        </Button>
        <Button size="sm">{t('showcase.buttons.small')}</Button>
        <Button size="icon" aria-label={t('showcase.buttons.settings')}>
          <Icon icon={Settings} size="lg" />
        </Button>
        <ActionMenu
          label={t('showcase.buttons.more')}
          actions={[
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
          ]}
        />
        <TextAnchor href="#components" className="min-h-11">
          {t('showcase.buttons.link')}
        </TextAnchor>
      </Cluster>
      <Button variant="primary" wide>
        {t('showcase.buttons.wide')}
      </Button>
    </Panel>
  )
}
