import { useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { DataState } from '@/components/DataState'
import { Text } from '@/components/Text'
import { useAppliedMode } from '@/hooks/useAppliedMode'
import { useNear } from '@/hooks/useNear'
import {
  drawingDocument,
  type Picture,
  pictureDocument,
  pictureOf,
} from '@/lib/diagramFrame'

const patience = 20000

interface Report {
  drawing: string
  picture: Picture | null
}

interface MarkdownDiagramProps {
  source: string
}

export function MarkdownDiagram({ source }: MarkdownDiagramProps) {
  const { t } = useTranslation()
  const mode = useAppliedMode()
  const [place, near] = useNear<HTMLDivElement>()
  const drawing = useMemo(() => drawingDocument(source, mode), [source, mode])
  const frame = useRef<HTMLIFrameElement>(null)
  const [report, setReport] = useState<Report | null>(null)
  useEffect(() => {
    if (!near) return undefined
    function receive(event: MessageEvent<unknown>) {
      if (event.source !== frame.current?.contentWindow) return
      setReport({ drawing, picture: pictureOf(event.data) })
    }
    const late = window.setTimeout(
      () =>
        setReport((held) =>
          held?.drawing === drawing ? held : { drawing, picture: null },
        ),
      patience,
    )
    window.addEventListener('message', receive)
    return () => {
      window.removeEventListener('message', receive)
      window.clearTimeout(late)
    }
  }, [drawing, near])
  const current = report?.drawing === drawing ? report : null
  const picture = current?.picture ?? null
  const shown = useMemo(
    () => picture && pictureDocument(picture, mode),
    [picture, mode],
  )
  return (
    <div ref={place} className="flex min-w-0 flex-col gap-3">
      {!current && <DataState loading />}
      {current && !picture && (
        <>
          <Text tone="danger" size="small" weight="strong">
            {t('fileView.diagramFailed')}
          </Text>
          <pre>
            <code>{source}</code>
          </pre>
        </>
      )}
      {near && !picture && (
        <div aria-hidden className="h-0 overflow-hidden">
          <iframe
            ref={frame}
            title={t('fileView.diagram')}
            tabIndex={-1}
            sandbox="allow-scripts"
            referrerPolicy="no-referrer"
            srcDoc={drawing}
            className="w-full"
          />
        </div>
      )}
      {picture && shown && (
        <div
          role="group"
          aria-label={t('fileView.diagram')}
          tabIndex={0}
          className="overflow-x-auto rounded-edge border border-line bg-field p-3"
        >
          <iframe
            title={t('fileView.diagram')}
            sandbox=""
            referrerPolicy="no-referrer"
            srcDoc={shown}
            style={{ width: picture.width, height: picture.height }}
            className="block max-w-none"
          />
        </div>
      )}
    </div>
  )
}
