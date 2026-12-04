import { Pencil, RotateCw, Square } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { BackAnchor } from '@/components/BackAnchor'
import { CompactHeader } from '@/components/CompactHeader'
import { Fold } from '@/components/Fold'
import { Icon } from '@/components/Icon'
import { IconButton } from '@/components/IconButton'
import { MeterStrip } from '@/components/MeterStrip'
import { Panel } from '@/components/Panel'
import { SessionStateBadge } from '@/components/SessionStateBadge'
import { SpaceMeter } from '@/components/SpaceMeter'
import { Text } from '@/components/Text'
import { Button } from '@/components/ui/button'
import { UsageMeter } from '@/components/UsageMeter'
import {
  sampleFolder,
  sampleProject,
  sampleSession,
} from '@/features/showcase/data'
import { useNotify } from '@/hooks/useNotify'

export function HeaderSection() {
  const { t } = useTranslation()
  const notify = useNotify()
  return (
    <Panel title={t('showcase.header.title')} className="md:col-span-2">
      <CompactHeader
        level={3}
        back={<BackAnchor href="#components">{sampleProject}</BackAnchor>}
        title={sampleSession}
        titleAction={
          <IconButton
            icon={Pencil}
            label={t('showcase.buttons.edit')}
            onClick={() => notify(t('showcase.buttons.edit'))}
          />
        }
        meta={
          <>
            <SessionStateBadge state="working" />
            <Text as="span" size="small">
              {sampleFolder}
            </Text>
          </>
        }
        actions={
          <>
            <Button size="sm">
              <Icon icon={RotateCw} />
              {t('showcase.header.restart')}
            </Button>
            <Button size="sm" variant="danger">
              <Icon icon={Square} />
              {t('showcase.header.stop')}
            </Button>
          </>
        }
      >
        <Fold
          label={t('showcase.header.usage')}
          summary={t('showcase.header.summary')}
        >
          <MeterStrip label={t('showcase.header.usage')}>
            <UsageMeter
              size="sm"
              label={t('showcase.header.context')}
              fraction={0.34}
            />
            <UsageMeter
              size="sm"
              label={t('showcase.header.week')}
              fraction={0.52}
            />
            <UsageMeter
              size="sm"
              label={t('showcase.header.fable')}
              fraction={null}
            />
            <UsageMeter
              size="sm"
              label={t('showcase.header.cpu')}
              fraction={0.93}
            />
            <SpaceMeter
              size="sm"
              label={t('showcase.header.memory')}
              usedGb={1.9}
              capGb={4}
            />
            <SpaceMeter
              size="sm"
              label={t('showcase.header.space')}
              usedGb={31}
              capGb={50}
            />
          </MeterStrip>
        </Fold>
      </CompactHeader>
    </Panel>
  )
}
