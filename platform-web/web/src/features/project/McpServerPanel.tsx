import { Plus } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { ConfirmDialog } from '@/components/ConfirmDialog'
import { Icon } from '@/components/Icon'
import { Panel } from '@/components/Panel'
import { Text } from '@/components/Text'
import { Button } from '@/components/ui/button'
import type { McpServer } from '@/demo/types'
import { McpServerDialog } from '@/features/project/McpServerDialog'
import { McpServerRows } from '@/features/project/McpServerRows'
import { useDemo } from '@/hooks/useDemo'

interface McpServerPanelProps {
  projectId: string
}

export function McpServerPanel({ projectId }: McpServerPanelProps) {
  const { t } = useTranslation()
  const { dispatch } = useDemo()
  const [editing, setEditing] = useState<McpServer | 'new' | null>(null)
  const [removing, setRemoving] = useState<McpServer | null>(null)
  const edited = editing === 'new' ? null : editing
  return (
    <Panel
      title={t('tools.mcp')}
      description={t('tools.mcpText')}
      action={
        <Button size="sm" onClick={() => setEditing('new')}>
          <Icon icon={Plus} />
          {t('tools.addMcp')}
        </Button>
      }
    >
      <McpServerRows
        projectId={projectId}
        onEdit={setEditing}
        onRemove={setRemoving}
      />
      <Text size="small" tone="faint">
        {t('tools.mcpNote')}
      </Text>
      <McpServerDialog
        key={edited?.id ?? 'new'}
        projectId={projectId}
        server={edited}
        open={editing !== null}
        onOpenChange={(open) => {
          if (!open) setEditing(null)
        }}
      />
      <ConfirmDialog
        open={removing !== null}
        onOpenChange={(open) => {
          if (!open) setRemoving(null)
        }}
        title={t('tools.removeTitle', { name: removing?.name })}
        text={t('tools.removeMcpText')}
        confirm={t('common.remove')}
        onConfirm={() => {
          if (removing) {
            dispatch({ type: 'removeMcpServer', serverId: removing.id })
          }
        }}
      />
    </Panel>
  )
}
