import { useTranslation } from 'react-i18next'

import { Fold } from '@/components/Fold'
import { MeterStrip } from '@/components/MeterStrip'
import { SpaceMeter } from '@/components/SpaceMeter'
import { UsageMeter } from '@/components/UsageMeter'
import type { Project, Session } from '@/demo/types'
import { useDemo } from '@/hooks/useDemo'

interface SessionMetersProps {
  project: Project
  session: Session
}

export function SessionMeters({ project, session }: SessionMetersProps) {
  const { t } = useTranslation()
  const { state } = useDemo()
  const account = state.accounts.find(
    (entry) => entry.id === session.accountId && entry.loggedIn,
  )
  const container = session.container
  return (
    <Fold
      label={t('session.meters.label')}
      summary={t('session.meters.summary', {
        value:
          session.context === null
            ? t('common.dash')
            : t('units.percent', { value: Math.round(session.context * 100) }),
      })}
    >
      <MeterStrip label={t('session.meters.label')}>
        <UsageMeter
          size="sm"
          label={t('session.meters.context')}
          fraction={session.context}
        />
        <UsageMeter
          size="sm"
          label={t('session.meters.week')}
          fraction={account?.weekUsage ?? null}
        />
        <UsageMeter
          size="sm"
          label={t('session.meters.fable')}
          fraction={account?.fableUsage ?? null}
        />
        <UsageMeter
          size="sm"
          label={t('session.meters.cpu')}
          fraction={container ? container.cpuUsed / container.cpuCap : null}
          text={
            container
              ? t('units.coresShort', {
                  used: container.cpuUsed,
                  cap: container.cpuCap,
                })
              : undefined
          }
        />
        <UsageMeter
          size="sm"
          label={t('session.meters.memory')}
          fraction={
            container ? container.memoryUsedGb / container.memoryCapGb : null
          }
          text={
            container
              ? t('units.gbShort', {
                  used: container.memoryUsedGb,
                  cap: container.memoryCapGb,
                })
              : undefined
          }
        />
        <SpaceMeter
          size="sm"
          label={t('session.meters.space')}
          usedGb={project.usedGb}
          capGb={project.capGb}
        />
      </MeterStrip>
    </Fold>
  )
}
