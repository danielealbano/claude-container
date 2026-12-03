export function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function uniqueSlug(value: string, taken: string[]): string {
  const base = slugify(value) || 'item'
  if (!taken.includes(base)) return base
  let index = 2
  while (taken.includes(`${base}-${index}`)) index += 1
  return `${base}-${index}`
}

export function quickSessionName(now: Date): string {
  const part = (value: number) => String(value).padStart(2, '0')
  const stamp = [
    now.getFullYear(),
    part(now.getMonth() + 1),
    part(now.getDate()),
    part(now.getHours()),
    part(now.getMinutes()),
    part(now.getSeconds()),
  ].join('')
  return `quicksession-${stamp}`
}
