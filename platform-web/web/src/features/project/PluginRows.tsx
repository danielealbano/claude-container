import { Trash2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { ActionMenu } from '@/components/ActionMenu'
import { DataState } from '@/components/DataState'
import { Row } from '@/components/Row'
import { RowList } from '@/components/RowList'
import type { Plugin } from '@/demo/types'
import { useDemo } from '@/hooks/useDemo'

interface PluginRowsProps {
  projectId: string
  onRemove?: (plugin: Plugin) => void
}

export function PluginRows({ projectId, onRemove }: PluginRowsProps) {
  const { t } = useTranslation()
  const { state } = useDemo()
  const plugins = state.plugins.filter(
    (plugin) => plugin.projectId === projectId,
  )
  return (
    <DataState
      empty={plugins.length === 0 ? t('tools.pluginsEmpty') : undefined}
    >
      <RowList>
        {plugins.map((plugin) => (
          <Row
            key={plugin.id}
            title={plugin.name}
            description={plugin.repository}
            trailing={
              onRemove && (
                <ActionMenu
                  label={t('tools.actionsFor', { name: plugin.name })}
                  actions={[
                    {
                      id: 'remove',
                      label: t('common.remove'),
                      icon: Trash2,
                      danger: true,
                      onSelect: () => onRemove(plugin),
                    },
                  ]}
                />
              )
            }
          />
        ))}
      </RowList>
    </DataState>
  )
}
