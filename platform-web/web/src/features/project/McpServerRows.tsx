import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import { DataState } from '@/components/DataState'
import { Row } from '@/components/Row'
import { RowList } from '@/components/RowList'
import type { McpServer } from '@/demo/types'
import { useDemo } from '@/hooks/useDemo'

interface McpServerRowsProps {
  projectId: string
  first?: ReactNode
  leading: (server: McpServer) => ReactNode
  description: (server: McpServer) => ReactNode
  trailing: (server: McpServer) => ReactNode
  detail: (server: McpServer) => ReactNode
}

export function McpServerRows({
  projectId,
  first,
  leading,
  description,
  trailing,
  detail,
}: McpServerRowsProps) {
  const { t } = useTranslation()
  const { state } = useDemo()
  const servers = state.mcpServers.filter(
    (server) => server.projectId === projectId,
  )
  return (
    <DataState
      empty={servers.length === 0 && !first ? t('tools.mcpEmpty') : undefined}
    >
      <RowList>
        {first}
        {servers.map((server) => (
          <Row
            key={server.id}
            leading={leading(server)}
            title={server.name}
            description={description(server)}
            trailing={trailing(server)}
          >
            {detail(server)}
          </Row>
        ))}
      </RowList>
    </DataState>
  )
}
