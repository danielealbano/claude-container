const reachable = /^(https?:|mailto:)/i

export function reachableAddress(address: string): string {
  return reachable.test(address) ? address : ''
}
