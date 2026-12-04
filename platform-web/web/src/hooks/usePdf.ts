import type { PDFDocumentProxy } from 'pdfjs-dist'

import { useLoaded } from '@/hooks/useLoaded'
import type { Loaded } from '@/lib/loaded'
import { openPdf } from '@/lib/pdf'

function open(file: Blob): Promise<PDFDocumentProxy> {
  return file.arrayBuffer().then(openPdf)
}

function close(pdf: PDFDocumentProxy) {
  void pdf.loadingTask.destroy()
}

export function usePdf(file: Blob): Loaded<PDFDocumentProxy> {
  return useLoaded(file, open, close)
}
