import { Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { ActionMenu } from '@/components/ActionMenu'
import { Panel } from '@/components/Panel'
import { Split } from '@/components/Split'
import type { McpServer, Project } from '@/demo/types'
import { McpServerForm } from '@/features/project/McpServerForm'
import { McpServerRows } from '@/features/project/McpServerRows'
import { useDemo } from '@/hooks/useDemo'
import { useNotify } from '@/hooks/useNotify'

interface McpTabProps {
  project: Project
}

export function McpTab({ project }: McpTabProps) {
  const { t } = useTranslation()
  const { dispatch } = useDemo()
  const notify = useNotify()
  const [editing, setEditing] = useState<string | null>(null)

  function remove(server: McpServer) {
    dispatch({ type: 'removeMcpServer', serverId: server.id })
    notify(t('tools.removed', { name: server.name }))
  }

  return (
    <Split
      main={
        <Panel title={t('tools.mcp')} description={t('tools.mcpText')}>
          <McpServerRows
            projectId={project.id}
            trailing={(server) => (
              <ActionMenu
                label={t('tools.actionsFor', { name: server.name })}
                actions={[
                  {
                    id: 'edit',
                    label: t('common.edit'),
                    icon: Pencil,
                    onSelect: () => setEditing(server.id),
                  },
                  {
                    id: 'remove',
                    label: t('common.remove'),
                    icon: Trash2,
                    danger: true,
                    onSelect: () => remove(server),
                  },
                ]}
              />
            )}
            detail={(server) =>
              editing === server.id && (
                <McpServerForm
                  projectId={project.id}
                  server={server}
                  onDone={() => setEditing(null)}
                />
              )
            }
          />
        </Panel>
      }
      aside={
        <Panel title={t('mcpForm.addTitle')}>
          <McpServerForm projectId={project.id} />
        </Panel>
      }
    />
  )
}
