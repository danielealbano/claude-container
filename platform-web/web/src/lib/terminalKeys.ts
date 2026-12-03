export const terminalKeyNames = [
  'esc',
  'tab',
  'ctrl',
  'enter',
  'left',
  'up',
  'down',
  'right',
] as const

export type TerminalKeyName = (typeof terminalKeyNames)[number]
