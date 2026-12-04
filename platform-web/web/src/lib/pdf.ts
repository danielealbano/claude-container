import {
  getDocument,
  GlobalWorkerOptions,
  type PDFDocumentProxy,
} from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'

GlobalWorkerOptions.workerSrc = workerUrl

const phoneCanvasPixels = 5242880
const canvasPixels = 2 ** 25

function assets(folder: string): string {
  return new URL(`pdfjs/${folder}/`, document.baseURI).href
}

export function openPdf(data: ArrayBuffer): Promise<PDFDocumentProxy> {
  return getDocument({
    data,
    cMapUrl: assets('cmaps'),
    iccUrl: assets('iccs'),
    standardFontDataUrl: assets('standard_fonts'),
    wasmUrl: assets('wasm'),
  }).promise
}

export function canvasPixelLimit(): number {
  return window.matchMedia('(pointer: coarse)').matches
    ? phoneCanvasPixels
    : canvasPixels
}
