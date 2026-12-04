import type { FilePlace } from '@/demo/types'

interface FilesSearch {
  place: 'home' | undefined
  path: string | undefined
  file: string | undefined
}

export function filesSearch(
  place: FilePlace,
  segments: string[] = [],
  file?: string,
): FilesSearch {
  return {
    place: place === 'home' ? 'home' : undefined,
    path: segments.join('/') || undefined,
    file,
  }
}
