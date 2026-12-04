import { useLoaded } from '@/hooks/useLoaded'
import type { Loaded } from '@/lib/loaded'

function read(blob: Blob): Promise<string> {
  return blob.text()
}

export function useBlobText(blob: Blob): Loaded<string> {
  return useLoaded(blob, read)
}
