export type OfficeKind = 'word' | 'excel' | 'powerpoint'

export type NamedKind = 'pdf' | 'markdown' | 'html' | OfficeKind

export type FileKind = NamedKind | 'text'

export type BlobKind = Exclude<FileKind, OfficeKind>

interface BlobSource {
  kind: BlobKind
  file: Blob
}

interface AddressSource {
  kind: OfficeKind
  address: string
}

export type FileSource = BlobSource | AddressSource

const kinds = new Map<string, NamedKind>([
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

function namedKindOf(name: string): NamedKind | null {
  const dot = name.lastIndexOf('.')
  if (dot <= 0) return null
  return kinds.get(name.slice(dot + 1).toLowerCase()) ?? null
}

export function fileKindOf(name: string, text = false): FileKind | null {
  return namedKindOf(name) ?? (text ? 'text' : null)
}

export function isOfficeKind(kind: FileKind): kind is OfficeKind {
  return officeKinds.has(kind)
}
