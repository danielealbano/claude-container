import { useTranslation } from 'react-i18next'

import { Panel } from '@/components/Panel'
import { Split } from '@/components/Split'
import type { Plugin, Project } from '@/demo/types'
import { PluginForm } from '@/features/project/PluginForm'
import { PluginRows } from '@/features/project/PluginRows'
import { useDemo } from '@/hooks/useDemo'
import { useNotify } from '@/hooks/useNotify'

interface PluginsTabProps {
  project: Project
}

export function PluginsTab({ project }: PluginsTabProps) {
  const { t } = useTranslation()
  const { dispatch } = useDemo()
  const notify = useNotify()

  function remove(plugin: Plugin) {
    dispatch({ type: 'removePlugin', pluginId: plugin.id })
    notify(t('tools.removed', { name: plugin.name }))
  }

  return (
    <Split
      main={
        <Panel title={t('tools.plugins')} description={t('tools.pluginsText')}>
          <PluginRows projectId={project.id} onRemove={remove} />
        </Panel>
      }
      aside={
        <Panel title={t('pluginForm.title')}>
          <PluginForm projectId={project.id} />
        </Panel>
      }
    />
  )
}
