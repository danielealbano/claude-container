export const modes = ['dark', 'light'] as const

export type Mode = (typeof modes)[number]

const storageKey = 'claude-container-mode'

function viewerMode(): Mode {
  const theme = document.documentElement.dataset.theme
  if (theme === 'dark' || theme === 'light') return theme
  return window.matchMedia('(prefers-color-scheme: light)').matches
    ? 'light'
    : 'dark'
}

function rememberedMode(): Mode | undefined {
  try {
    const stored = window.localStorage.getItem(storageKey)
    return modes.find((mode) => mode === stored)
  } catch {
    return undefined
  }
}

export function startingMode(): Mode {
  return rememberedMode() ?? viewerMode()
}

export function applyMode(mode: Mode) {
  document.documentElement.dataset.mode = mode
}

export function rememberMode(mode: Mode) {
  try {
    window.localStorage.setItem(storageKey, mode)
  } catch {
    return
  }
}
