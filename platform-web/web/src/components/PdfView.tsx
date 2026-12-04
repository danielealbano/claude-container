import { ZoomIn, ZoomOut } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Cluster } from '@/components/Cluster'
import { DataState } from '@/components/DataState'
import { IconButton } from '@/components/IconButton'
import { PdfPage } from '@/components/PdfPage'
import { Text } from '@/components/Text'
import { useElementWidth } from '@/hooks/useElementWidth'
import { usePdf } from '@/hooks/usePdf'

const zooms = [0.5, 0.75, 1, 1.5, 2, 3]
const fitWidth = zooms.indexOf(1)

interface PdfViewProps {
  file: Blob
}

export function PdfView({ file }: PdfViewProps) {
  const { t } = useTranslation()
  const pdf = usePdf(file)
  const [pagesRef, available] = useElementWidth()
  const [step, setStep] = useState(fitWidth)
  const zoom = zooms[step] ?? 1
  return (
    <DataState
      loading={pdf.status === 'loading'}
      error={pdf.status === 'failed'}
    >
      {pdf.status === 'ready' && (
        <div className="flex min-w-0 flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Text size="small">
              {t('fileView.pages', { count: pdf.value.numPages })}
            </Text>
            <Cluster gap="sm">
              <IconButton
                icon={ZoomOut}
                label={t('fileView.zoomOut')}
                disabled={step === 0}
                onClick={() => setStep(step - 1)}
              />
              <Text
                as="span"
                size="small"
                tone="default"
                className="w-12 text-center tabular-nums"
              >
                {t('fileView.zoom', { percent: Math.round(zoom * 100) })}
              </Text>
              <IconButton
                icon={ZoomIn}
                label={t('fileView.zoomIn')}
                disabled={step === zooms.length - 1}
                onClick={() => setStep(step + 1)}
              />
            </Cluster>
          </div>
          <div
            ref={pagesRef}
            className="flex flex-col gap-3 overflow-x-auto p-px"
          >
            {available > 0 &&
              Array.from({ length: pdf.value.numPages }, (_, index) => (
                <PdfPage
                  key={index}
                  pdf={pdf.value}
                  number={index + 1}
                  width={Math.round(available * zoom)}
                  shape={Math.SQRT2}
                  label={t('fileView.page', {
                    page: index + 1,
                    count: pdf.value.numPages,
                  })}
                />
              ))}
          </div>
        </div>
      )}
    </DataState>
  )
}
