export interface Upload {
  path: string[]
  file: File | null
}

export const canPickFolders =
  typeof HTMLInputElement !== 'undefined' &&
  'webkitdirectory' in HTMLInputElement.prototype

export function uploadsFromList(files: FileList | null): Upload[] {
  return Array.from(files ?? []).map((file) => ({
    path: file.webkitRelativePath.split('/').slice(0, -1),
    file,
  }))
}

function isFolder(entry: FileSystemEntry): entry is FileSystemDirectoryEntry {
  return entry.isDirectory
}

function isFile(entry: FileSystemEntry): entry is FileSystemFileEntry {
  return entry.isFile
}

function fileOf(entry: FileSystemFileEntry): Promise<File> {
  return new Promise((resolve, reject) => entry.file(resolve, reject))
}

async function entriesOf(
  folder: FileSystemDirectoryEntry,
): Promise<FileSystemEntry[]> {
  const reader = folder.createReader()
  const entries: FileSystemEntry[] = []
  for (;;) {
    const batch = await new Promise<FileSystemEntry[]>((resolve, reject) =>
      reader.readEntries(resolve, reject),
    )
    if (batch.length === 0) return entries
    entries.push(...batch)
  }
}

async function uploadsOf(
  entry: FileSystemEntry,
  path: string[],
): Promise<Upload[]> {
  if (isFile(entry)) return [{ path, file: await fileOf(entry) }]
  if (!isFolder(entry)) return []
  const inside = [...path, entry.name]
  const entries = await entriesOf(entry)
  if (entries.length === 0) return [{ path: inside, file: null }]
  const nested = await Promise.all(
    entries.map((child) => uploadsOf(child, inside)),
  )
  return nested.flat()
}

export async function uploadsFromDrop(
  transfer: DataTransfer,
): Promise<Upload[]> {
  const entries = Array.from(transfer.items)
    .filter((item) => item.kind === 'file')
    .map((item) => item.webkitGetAsEntry())
    .filter((entry) => entry !== null)
  if (entries.length === 0) return uploadsFromList(transfer.files)
  const nested = await Promise.all(entries.map((entry) => uploadsOf(entry, [])))
  return nested.flat()
}
