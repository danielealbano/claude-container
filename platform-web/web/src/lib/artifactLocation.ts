const startPath = '/projects'
const separator = '--'

export function pathFromHash(hash: string): string {
  const name = hash.replace(/^#/, '')
  if (!name) return startPath
  return `/${name.split(separator).join('/')}`
}

export function hashFromPath(path: string): string {
  const trimmed = path.replace(/^\/+|\/+$/g, '')
  return trimmed.split('/').join(separator)
}
