export const modes = ['dark', 'light'] as const

export type Mode = (typeof modes)[number]

export const themes = ['light', 'system', 'dark'] as const

export type Theme = (typeof themes)[number]

const storageKey = 'claude-container-mode'

const lightViewer = '(prefers-color-scheme: light)'

export function viewerMode(): Mode {
  const theme = document.documentElement.dataset.theme
  if (theme === 'dark' || theme === 'light') return theme
  return window.matchMedia(lightViewer).matches ? 'light' : 'dark'
}

export function watchViewerMode(onChange: () => void) {
  const query = window.matchMedia(lightViewer)
  const observer = new MutationObserver(onChange)
  query.addEventListener('change', onChange)
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  })
  return () => {
    query.removeEventListener('change', onChange)
    observer.disconnect()
  }
}

export function startingTheme(): Theme {
  try {
    const stored = window.localStorage.getItem(storageKey)
    return themes.find((theme) => theme === stored) ?? 'system'
  } catch {
    return 'system'
  }
}

export function modeOf(theme: Theme, viewer: Mode): Mode {
  return theme === 'system' ? viewer : theme
}

export function startingMode(): Mode {
  return modeOf(startingTheme(), viewerMode())
}

export function applyMode(mode: Mode) {
  document.documentElement.dataset.mode = mode
}

export function appliedMode(): Mode {
  return document.documentElement.dataset.mode === 'dark' ? 'dark' : 'light'
}

export function watchAppliedMode(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-mode'],
  })
  return () => observer.disconnect()
}

export function rememberTheme(theme: Theme) {
  try {
    window.localStorage.setItem(storageKey, theme)
  } catch {
    return
  }
}
