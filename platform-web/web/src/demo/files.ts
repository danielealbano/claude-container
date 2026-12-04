import type { FileEntry } from '@/demo/types'
import { fileKindOf, type FileSource, isOfficeKind } from '@/lib/fileKinds'
import { formatBytes } from '@/lib/format'
import { isTextBlob } from '@/lib/textSniff'
import { uniqueSlug } from '@/lib/slug'
import type { Upload } from '@/lib/uploads'

export function mergeEntries(
  entries: FileEntry[],
  added: FileEntry[],
): FileEntry[] {
  return added.reduce((merged, entry) => {
    const match = merged.find((existing) => existing.name === entry.name)
    if (!match) {
      return [
        ...merged,
        {
          ...entry,
          id: uniqueSlug(
            entry.name,
            merged.map((existing) => existing.id),
          ),
          children: entry.children && mergeEntries([], entry.children),
        },
      ]
    }
    return merged.map((existing) => {
      if (existing !== match) return existing
      if (match.children && entry.children) {
        return {
          ...match,
          children: mergeEntries(match.children, entry.children),
        }
      }
      return {
        ...entry,
        id: match.id,
        children: entry.children && mergeEntries([], entry.children),
      }
    })
  }, entries)
}

function branchOf(
  upload: Upload,
  changedAt: string,
  text: boolean,
): FileEntry | null {
  const leaf: FileEntry | null = upload.file && {
    id: '',
    name: upload.file.name,
    size: formatBytes(upload.file.size),
    changedAt,
    blob: upload.file,
    text,
  }
  return upload.path.reduceRight<FileEntry | null>(
    (inner, name) => ({
      id: '',
      name,
      size: null,
      changedAt,
      children: inner ? [inner] : [],
    }),
    leaf,
  )
}

export async function entriesOfUploads(
  uploads: Upload[],
  changedAt: string,
): Promise<FileEntry[]> {
  const texts = await Promise.all(
    uploads.map((upload) =>
      upload.file ? isTextBlob(upload.file).catch(() => false) : false,
    ),
  )
  return uploads.reduce<FileEntry[]>((entries, upload, index) => {
    const branch = branchOf(upload, changedAt, texts[index] ?? false)
    return branch ? mergeEntries(entries, [branch]) : entries
  }, [])
}

export function fileSourceOf(entry: FileEntry): FileSource | null {
  const kind = fileKindOf(entry.name, entry.text)
  if (!kind) return null
  if (isOfficeKind(kind)) {
    return entry.address ? { kind, address: entry.address } : null
  }
  return entry.blob ? { kind, file: entry.blob } : null
}
