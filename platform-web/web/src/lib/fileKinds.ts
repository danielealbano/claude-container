export type BlobKind = 'pdf' | 'markdown' | 'html'

export type OfficeKind = 'word' | 'excel' | 'powerpoint'

export type FileKind = BlobKind | OfficeKind

interface BlobSource {
  kind: BlobKind
  file: Blob
}

interface AddressSource {
  kind: OfficeKind
  address: string
}

export type FileSource = BlobSource | AddressSource

const kinds = new Map<string, FileKind>([
  ['pdf', 'pdf'],
  ['md', 'markdown'],
  ['markdown', 'markdown'],
  ['html', 'html'],
  ['htm', 'html'],
  ['doc', 'word'],
  ['docx', 'word'],
  ['xls', 'excel'],
  ['xlsx', 'excel'],
  ['ppt', 'powerpoint'],
  ['pptx', 'powerpoint'],
])

const officeKinds: ReadonlySet<FileKind> = new Set([
  'word',
  'excel',
  'powerpoint',
])

export function fileKindOf(name: string): FileKind | null {
  const dot = name.lastIndexOf('.')
  if (dot <= 0) return null
  return kinds.get(name.slice(dot + 1).toLowerCase()) ?? null
}

export function isOfficeKind(kind: FileKind): kind is OfficeKind {
  return officeKinds.has(kind)
}
