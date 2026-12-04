import { Globe, Pencil, SquareTerminal, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { ActionMenu } from '@/components/ActionMenu'
import { AddButton } from '@/components/AddButton'
import { AddRow } from '@/components/AddRow'
import { Icon } from '@/components/Icon'
import { Panel } from '@/components/Panel'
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
  const [adding, setAdding] = useState(false)
  const [editing, setEditing] = useState<string | null>(null)

  function remove(server: McpServer) {
    dispatch({ type: 'removeMcpServer', serverId: server.id })
    notify(t('tools.removed', { name: server.name }))
  }

  return (
    <Panel
      title={t('tools.mcp')}
      description={t('tools.mcpText')}
      action={
        !adding && (
          <AddButton
            label={t('mcpForm.addTitle')}
            onClick={() => {
              setEditing(null)
              setAdding(true)
            }}
          />
        )
      }
    >
      <McpServerRows
        projectId={project.id}
        first={
          adding && (
            <AddRow title={t('mcpForm.newTitle')}>
              <McpServerForm
                projectId={project.id}
                onDone={() => setAdding(false)}
              />
            </AddRow>
          )
        }
        leading={(server) => (
          <Icon
            icon={server.kind === 'remote' ? Globe : SquareTerminal}
            className="text-ink-2"
          />
        )}
        description={(server) =>
          t(`tools.kinds.${server.kind}`, {
            target: server.target,
            auth: t(`tools.auths.${server.auth}`),
          })
        }
        trailing={(server) => (
          <ActionMenu
            label={t('tools.actionsFor', { name: server.name })}
            actions={[
              {
                id: 'edit',
                label: t('common.edit'),
                icon: Pencil,
                onSelect: () => {
                  setAdding(false)
                  setEditing(server.id)
                },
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
  )
}
