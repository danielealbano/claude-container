import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { AddButton } from '@/components/AddButton'
import { AddRow } from '@/components/AddRow'
import { Panel } from '@/components/Panel'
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
  const [adding, setAdding] = useState(false)

  function remove(plugin: Plugin) {
    dispatch({ type: 'removePlugin', pluginId: plugin.id })
    notify(t('tools.removed', { name: plugin.name }))
  }

  return (
    <Panel
      title={t('tools.plugins')}
      description={t('tools.pluginsText')}
      action={
        !adding && (
          <AddButton
            label={t('pluginForm.title')}
            onClick={() => setAdding(true)}
          />
        )
      }
    >
      <PluginRows
        projectId={project.id}
        first={
          adding && (
            <AddRow title={t('pluginForm.newTitle')}>
              <PluginForm
                projectId={project.id}
                onDone={() => setAdding(false)}
              />
            </AddRow>
          )
        }
        onRemove={remove}
      />
    </Panel>
  )
}
