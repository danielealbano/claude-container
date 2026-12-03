import { LogOut, Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { ActionMenu, type MenuAction } from '@/components/ActionMenu'
import { DataState } from '@/components/DataState'
import { Row } from '@/components/Row'
import { RowList } from '@/components/RowList'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { McpServer } from '@/demo/types'
import { LinkRequestDialog } from '@/features/signins/LinkRequestDialog'
import { useDemo } from '@/hooks/useDemo'

interface McpServerRowsProps {
  projectId: string
  onEdit?: (server: McpServer) => void
  onRemove?: (server: McpServer) => void
}

export function McpServerRows({
  projectId,
  onEdit,
  onRemove,
}: McpServerRowsProps) {
  const { t } = useTranslation()
  const { state, dispatch } = useDemo()
  const [signingIn, setSigningIn] = useState<string | null>(null)
  const servers = state.mcpServers.filter(
    (server) => server.projectId === projectId,
  )

  function actionsOf(server: McpServer): MenuAction[] {
    const actions: MenuAction[] = []
    if (onEdit) {
      actions.push({
        id: 'edit',
        label: t('common.edit'),
        icon: Pencil,
        onSelect: () => onEdit(server),
      })
    }
    if (server.needsSignIn && server.signedIn) {
      actions.push({
        id: 'sign-out',
        label: t('common.signOut'),
        icon: LogOut,
        onSelect: () => dispatch({ type: 'signOutMcp', serverId: server.id }),
      })
    }
    if (onRemove) {
      actions.push({
        id: 'remove',
        label: t('common.remove'),
        icon: Trash2,
        danger: true,
        onSelect: () => onRemove(server),
      })
    }
    return actions
  }

  return (
    <DataState empty={servers.length === 0 ? t('tools.mcpEmpty') : undefined}>
      <RowList>
        {servers.map((server) => (
          <Row
            key={server.id}
            title={server.name}
            description={t(`tools.kinds.${server.kind}`, {
              target: server.target,
            })}
            trailing={
              <>
                {server.needsSignIn && server.signedIn && (
                  <Badge tone="live">{t('tools.signedIn')}</Badge>
                )}
                {server.needsSignIn && !server.signedIn && (
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() => setSigningIn(server.id)}
                  >
                    {t('common.signIn')}
                  </Button>
                )}
                <ActionMenu
                  label={t('tools.actionsFor', { name: server.name })}
                  actions={actionsOf(server)}
                />
              </>
            }
          />
        ))}
      </RowList>
      <LinkRequestDialog
        serverId={signingIn}
        onClose={() => setSigningIn(null)}
      />
    </DataState>
  )
}
