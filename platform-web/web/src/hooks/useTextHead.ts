import { useLoaded } from '@/hooks/useLoaded'
import type { Loaded } from '@/lib/loaded'
import { readTextHead } from '@/lib/textSniff'

export function useTextHead(blob: Blob): Loaded<string> {
  return useLoaded(blob, readTextHead)
}
