import {
  OutputScale,
  type PDFDocumentProxy,
  RenderingCancelledException,
  type RenderTask,
} from 'pdfjs-dist'
import { useEffect, useRef, useState } from 'react'

import { ViewFailed } from '@/components/ViewFailed'
import { useNearViewport } from '@/hooks/useNearViewport'
import { canvasPixelLimit } from '@/lib/pdf'

const longestCanvasSide = 32767
const screenAreaMargin = 200

interface PdfPageProps {
  pdf: PDFDocumentProxy
  number: number
  width: number
  shape: number
  label: string
}

export function PdfPage({ pdf, number, width, shape, label }: PdfPageProps) {
  const [ref, near] = useNearViewport()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [ownShape, setOwnShape] = useState<number | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (!near || width === 0) return
    let current = true
    let task: RenderTask | null = null
    pdf
      .getPage(number)
      .then((page) => {
        const canvas = canvasRef.current
        if (!current || !canvas) return
        const base = page.getViewport({ scale: 1 })
        const ratio = base.height / base.width
        setOwnShape(ratio)
        const output = new OutputScale()
        output.limitCanvas(
          width,
          width * ratio,
          canvasPixelLimit(),
          longestCanvasSide,
          screenAreaMargin,
        )
        const viewport = page.getViewport({
          scale: (width / base.width) * output.sx,
        })
        canvas.width = Math.floor(viewport.width)
        canvas.height = Math.floor(viewport.height)
        task = page.render({ canvas, viewport })
        return task.promise
      })
      .catch((error: unknown) => {
        if (current && !(error instanceof RenderingCancelledException)) {
          setFailed(true)
        }
      })
    return () => {
      current = false
      task?.cancel()
    }
  }, [pdf, number, width, near])

  return (
    <div
      ref={ref}
      role="img"
      aria-label={label}
      className="mx-auto shrink-0 bg-field outline outline-line"
      style={{ width, height: Math.round(width * (ownShape ?? shape)) }}
    >
      {failed ? (
        <ViewFailed />
      ) : (
        near && (
          <canvas key={width} ref={canvasRef} className="block size-full" />
        )
      )}
    </div>
  )
}
