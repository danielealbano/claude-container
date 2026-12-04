export type FileKind = 'pdf' | 'markdown' | 'html'

const kinds = new Map<string, FileKind>([
  ['pdf', 'pdf'],
  ['md', 'markdown'],
  ['markdown', 'markdown'],
  ['html', 'html'],
  ['htm', 'html'],
])

export function fileKindOf(name: string): FileKind | null {
  const dot = name.lastIndexOf('.')
  if (dot <= 0) return null
  return kinds.get(name.slice(dot + 1).toLowerCase()) ?? null
}
