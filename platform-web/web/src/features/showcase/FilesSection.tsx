import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { FileView } from '@/components/FileView'
import { OpenInTabButton } from '@/components/OpenInTabButton'
import { Panel } from '@/components/Panel'
import { SegmentedControl } from '@/components/SegmentedControl'
import {
  apiLogSource,
  invoicesPageFile,
  invoiceSource,
  pricingProposalAddress,
  pricingReviewFile,
  readmeFile,
} from '@/demo/samples'
import type { FileSource } from '@/lib/fileKinds'
import { officePageAddress } from '@/lib/office'

type Sample = 'markdown' | 'code' | 'log' | 'html' | 'pdf' | 'office'

const samples: Record<Sample, FileSource> = {
  markdown: { kind: 'markdown', file: readmeFile },
  code: { kind: 'text', file: new Blob([invoiceSource]) },
  log: { kind: 'text', file: new Blob([apiLogSource]) },
  html: { kind: 'html', file: invoicesPageFile },
  pdf: { kind: 'pdf', file: pricingReviewFile },
  office: { kind: 'word', address: pricingProposalAddress },
}

const names: Partial<Record<Sample, string>> = {
  code: 'invoice.go',
  log: 'api.log',
}

export function FilesSection() {
  const { t } = useTranslation()
  const [sample, setSample] = useState<Sample>('markdown')
  return (
    <Panel
      title={t('showcase.files.title')}
      className="md:col-span-2"
      action={
        sample === 'office' && (
          <OpenInTabButton href={officePageAddress(pricingProposalAddress)} />
        )
      }
    >
      <SegmentedControl
        label={t('showcase.files.kind')}
        value={sample}
        onValueChange={setSample}
        segments={[
          { value: 'markdown', label: t('showcase.files.markdown') },
          { value: 'code', label: t('showcase.files.code') },
          { value: 'log', label: t('showcase.files.log') },
          { value: 'html', label: t('showcase.files.html') },
          { value: 'pdf', label: t('showcase.files.pdf') },
          { value: 'office', label: t('showcase.files.office') },
        ]}
      />
      <FileView
        source={samples[sample]}
        name={names[sample] ?? t(`showcase.files.${sample}`)}
      />
    </Panel>
  )
}
