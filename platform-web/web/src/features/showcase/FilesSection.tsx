import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { FileView } from '@/components/FileView'
import { Panel } from '@/components/Panel'
import { SegmentedControl } from '@/components/SegmentedControl'
import { invoicesPageFile, pricingReviewFile, readmeFile } from '@/demo/samples'
import type { FileKind } from '@/lib/fileKinds'

const samples: Record<FileKind, Blob> = {
  markdown: readmeFile,
  html: invoicesPageFile,
  pdf: pricingReviewFile,
}

export function FilesSection() {
  const { t } = useTranslation()
  const [kind, setKind] = useState<FileKind>('markdown')
  return (
    <Panel title={t('showcase.files.title')} className="md:col-span-2">
      <SegmentedControl
        label={t('showcase.files.kind')}
        value={kind}
        onValueChange={setKind}
        segments={[
          { value: 'markdown', label: t('showcase.files.markdown') },
          { value: 'html', label: t('showcase.files.html') },
          { value: 'pdf', label: t('showcase.files.pdf') },
        ]}
      />
      <FileView
        kind={kind}
        file={samples[kind]}
        name={t(`showcase.files.${kind}`)}
      />
    </Panel>
  )
}
