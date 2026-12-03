import { Puzzle, Trash2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { DataState } from '@/components/DataState'
import { Icon } from '@/components/Icon'
import { Row } from '@/components/Row'
import { RowList } from '@/components/RowList'
import { Button } from '@/components/ui/button'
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
            leading={<Icon icon={Puzzle} className="text-ink-2" />}
            title={plugin.name}
            description={plugin.repository}
            trailing={
              onRemove && (
                <Button
                  size="sm"
                  aria-label={t('tools.removeNamed', { name: plugin.name })}
                  onClick={() => onRemove(plugin)}
                >
                  <Icon icon={Trash2} />
                  {t('common.remove')}
                </Button>
              )
            }
          />
        ))}
      </RowList>
    </DataState>
  )
}
