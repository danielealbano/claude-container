export const demoNow = '2026-12-03T10:27:00Z'

const minute = 60_000

export function minutesAgo(minutes: number): string {
  return new Date(Date.parse(demoNow) - minutes * minute).toISOString()
}

export function minutesSince(iso: string): number {
  return Math.max(
    0,
    Math.round((Date.parse(demoNow) - Date.parse(iso)) / minute),
  )
}

export function daysSince(iso: string): number {
  return Math.floor(minutesSince(iso) / (60 * 24))
}
