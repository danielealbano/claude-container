import { Plus } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { ConfirmDialog } from '@/components/ConfirmDialog'
import { Icon } from '@/components/Icon'
import { Panel } from '@/components/Panel'
import { Button } from '@/components/ui/button'
import type { Plugin } from '@/demo/types'
import { PluginDialog } from '@/features/project/PluginDialog'
import { PluginRows } from '@/features/project/PluginRows'
import { useDemo } from '@/hooks/useDemo'

interface PluginPanelProps {
  projectId: string
}

export function PluginPanel({ projectId }: PluginPanelProps) {
  const { t } = useTranslation()
  const { dispatch } = useDemo()
  const [adding, setAdding] = useState(false)
  const [removing, setRemoving] = useState<Plugin | null>(null)
  return (
    <Panel
      title={t('tools.plugins')}
      description={t('tools.pluginsText')}
      action={
        <Button size="sm" onClick={() => setAdding(true)}>
          <Icon icon={Plus} />
          {t('tools.addPlugin')}
        </Button>
      }
    >
      <PluginRows projectId={projectId} onRemove={setRemoving} />
      <PluginDialog
        projectId={projectId}
        open={adding}
        onOpenChange={setAdding}
      />
      <ConfirmDialog
        open={removing !== null}
        onOpenChange={(open) => {
          if (!open) setRemoving(null)
        }}
        title={t('tools.removeTitle', { name: removing?.name })}
        text={t('tools.removePluginText')}
        confirm={t('common.remove')}
        onConfirm={() => {
          if (removing) {
            dispatch({ type: 'removePlugin', pluginId: removing.id })
          }
        }}
      />
    </Panel>
  )
}
