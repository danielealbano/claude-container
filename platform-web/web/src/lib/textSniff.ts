export const sniffLength = 256

export const textLimit = 2 * 1024 * 1024

const textControls: ReadonlySet<number> = new Set([
  0x09, 0x0a, 0x0c, 0x0d, 0x1b,
])

function isBinaryByte(byte: number): boolean {
  return byte === 0x7f || (byte < 0x20 && !textControls.has(byte))
}

export function looksLikeText(head: Uint8Array, cut: boolean): boolean {
  if (head.some(isBinaryByte)) return false
  try {
    new TextDecoder('utf-8', { fatal: true }).decode(head, { stream: cut })
    return true
  } catch {
    return false
  }
}

export async function isTextBlob(blob: Blob): Promise<boolean> {
  const head = await blob.slice(0, sniffLength).arrayBuffer()
  return looksLikeText(new Uint8Array(head), blob.size > sniffLength)
}

export async function readTextHead(blob: Blob): Promise<string> {
  const head = await blob.slice(0, textLimit).arrayBuffer()
  return new TextDecoder().decode(head, { stream: blob.size > textLimit })
}
