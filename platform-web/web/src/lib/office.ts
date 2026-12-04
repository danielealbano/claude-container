export const officeViewer = 'https://view.officeapps.live.com'

export function officeFrameAddress(address: string): string {
  return `${officeViewer}/op/embed.aspx?src=${encodeURIComponent(address)}`
}

export function officePageAddress(address: string): string {
  return `${officeViewer}/op/view.aspx?src=${encodeURIComponent(address)}`
}
