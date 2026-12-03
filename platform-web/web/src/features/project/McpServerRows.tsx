import { Globe, SquareTerminal } from 'lucide-react'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import { DataState } from '@/components/DataState'
import { Icon } from '@/components/Icon'
import { Row } from '@/components/Row'
import { RowList } from '@/components/RowList'
import type { McpServer } from '@/demo/types'
import { useDemo } from '@/hooks/useDemo'

interface McpServerRowsProps {
  projectId: string
  trailing: (server: McpServer) => ReactNode
  detail: (server: McpServer) => ReactNode
}

export function McpServerRows({
  projectId,
  trailing,
  detail,
}: McpServerRowsProps) {
  const { t } = useTranslation()
  const { state } = useDemo()
  const servers = state.mcpServers.filter(
    (server) => server.projectId === projectId,
  )
  return (
    <DataState empty={servers.length === 0 ? t('tools.mcpEmpty') : undefined}>
      <RowList>
        {servers.map((server) => (
          <Row
            key={server.id}
            leading={
              <Icon
                icon={server.kind === 'remote' ? Globe : SquareTerminal}
                className="text-ink-2"
              />
            }
            title={server.name}
            description={t(`tools.kinds.${server.kind}`, {
              target: server.target,
            })}
            trailing={trailing(server)}
          >
            {detail(server)}
          </Row>
        ))}
      </RowList>
    </DataState>
  )
}
