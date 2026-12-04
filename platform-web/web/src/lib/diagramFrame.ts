import font from '@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2?inline'
import type { Mermaid, MermaidConfig } from 'mermaid'
import program from 'mermaid/dist/mermaid.min.js?url'

import type { Mode } from '@/lib/mode'

declare global {
  interface Window {
    mermaid?: Mermaid
  }
}

export interface Picture {
  svg: string
  width: number
  height: number
}

interface Drawing {
  source: string
  config: MermaidConfig
}

const longest = 20000

const heaviest = 4_000_000

const shares = [0.4, 0.2] as const

const fixedGrey = '#444444'

const painter = document.createElement('canvas').getContext('2d')

function token(name: string): string {
  return getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim()
}

function colour(name: string): string {
  const written = token(name)
  if (!painter) return written
  painter.fillStyle = written
  return typeof painter.fillStyle === 'string' ? painter.fillStyle : written
}

function mixed(colour: string, ground: string, share: number): string {
  const part = (hex: string, at: number) =>
    Number.parseInt(hex.slice(at, at + 2), 16)
  const parts = [1, 3, 5].map((at) =>
    Math.round(part(colour, at) * share + part(ground, at) * (1 - share))
      .toString(16)
      .padStart(2, '0'),
  )
  return `#${parts.join('')}`
}

function numbered(name: string, colours: string[], first: number) {
  return Object.fromEntries(
    colours.map((colour, at) => [`${name}${at + first}`, colour]),
  )
}

function configOf(mode: Mode): MermaidConfig {
  const ink = colour('--ink')
  const soft = colour('--ink-2')
  const faint = colour('--ink-3')
  const line = colour('--line')
  const frame = colour('--line-strong')
  const field = colour('--field')
  const surface = colour('--surface')
  const raised = colour('--raised')
  const accent = colour('--accent')
  const danger = colour('--danger')
  const hues = [
    accent,
    colour('--code-keyword'),
    colour('--code-string'),
    colour('--code-value'),
    faint,
    ink,
  ]
  const scale = shares.flatMap((share) =>
    hues.map((hue) => mixed(hue, field, share)),
  )
  return {
    startOnLoad: false,
    securityLevel: 'strict',
    suppressErrorRendering: true,
    theme: 'base',
    look: 'classic',
    fontFamily: token('--type'),
    journey: {
      actorColours: [ink, ...hues.slice(1, 5), accent],
    },
    themeVariables: {
      darkMode: mode === 'dark',
      background: field,
      primaryColor: surface,
      primaryTextColor: ink,
      primaryBorderColor: frame,
      secondaryColor: raised,
      secondaryTextColor: ink,
      secondaryBorderColor: line,
      tertiaryColor: colour('--ground'),
      tertiaryTextColor: ink,
      tertiaryBorderColor: line,
      lineColor: soft,
      textColor: ink,
      noteBkgColor: accent,
      noteTextColor: colour('--accent-ink'),
      noteBorderColor: frame,
      edgeLabelBackground: field,
      dropShadow: 'none',
      ...numbered('pie', scale, 1),
      ...numbered('cScale', scale, 0),
      ...numbered('git', scale.slice(0, 8), 0),
      ...numbered('fillType', scale.slice(0, 8), 0),
      ...numbered('venn', scale.slice(0, 8), 1),
      xyChart: { plotColorPalette: scale.join(',') },
      pieStrokeColor: frame,
      pieOuterStrokeColor: frame,
      pieOpacity: '1',
      branchLabelColor: ink,
      gridColor: line,
      altSectionBkgColor: field,
      excludeBkgColor: raised,
      doneTaskBkgColor: raised,
      doneTaskBorderColor: line,
      activeTaskBkgColor: mixed(accent, field, shares[0]),
      activeTaskBorderColor: frame,
      critBkgColor: mixed(danger, field, 0.3),
      critBorderColor: danger,
      todayLineColor: danger,
      vertLineColor: faint,
      taskTextClickableColor: ink,
      attributeBackgroundColorOdd: surface,
      attributeBackgroundColorEven: raised,
      archEdgeColor: soft,
      archEdgeArrowColor: soft,
      archGroupBorderColor: frame,
      radar: { axisColor: soft, graticuleColor: line },
      packet: {
        startByteColor: ink,
        endByteColor: ink,
        labelColor: ink,
        titleColor: ink,
        blockStrokeColor: frame,
        blockFillColor: surface,
      },
    },
  }
}

async function draw(): Promise<void> {
  const report = (message: Picture | { failed: true }) =>
    parent.postMessage(message, '*')
  try {
    const api = window.mermaid
    const holder = document.getElementById('drawing')
    if (!api || !holder) throw new Error('nothing to draw with')
    const drawing: Drawing = JSON.parse(holder.textContent)
    api.initialize(drawing.config)
    await document.fonts.load(`16px ${drawing.config.fontFamily}`)
    const { svg } = await api.render('diagram', drawing.source)
    document.body.innerHTML = svg
    const drawn = document.body.querySelector('svg')
    if (!drawn) throw new Error('nothing drawn')
    const box = drawn.viewBox.baseVal
    const size = box.width > 0 ? box : drawn.getBoundingClientRect()
    drawn.setAttribute('width', `${size.width}`)
    drawn.setAttribute('height', `${size.height}`)
    drawn.style.maxWidth = 'none'
    report({ svg: drawn.outerHTML, width: size.width, height: size.height })
  } catch {
    report({ failed: true })
  }
}

function opening(mode: Mode): string[] {
  return [
    '<!doctype html>',
    '<meta charset="utf-8">',
    `<meta name="color-scheme" content="${mode}">`,
    '<style>',
    `@font-face{font-family:'JetBrains Mono Variable';font-weight:100 800;src:url(${font}) format('woff2')}`,
    `html,body{margin:0;overflow:hidden;background:${colour('--field')}}`,
    'svg{display:block}',
    `[fill='${fixedGrey}']{fill:${colour('--ink-2')}}[stroke='${fixedGrey}']{stroke:${colour('--ink-2')}}`,
    mode === 'dark' ? '.links>.link{mix-blend-mode:screen!important}' : '',
    '</style>',
    '<body>',
  ]
}

export function drawingDocument(source: string, mode: Mode): string {
  const drawing: Drawing = { source, config: configOf(mode) }
  return [
    ...opening(mode),
    `<script type="application/json" id="drawing">${JSON.stringify(drawing).replaceAll('<', '\\u003c')}</script>`,
    `<script src="${program}"></script>`,
    `<script>(${draw.toString()})()</script>`,
  ].join('')
}

export function pictureDocument(picture: Picture, mode: Mode): string {
  return [...opening(mode), picture.svg].join('')
}

function isLength(value: unknown): value is number {
  return typeof value === 'number' && value > 0 && value <= longest
}

export function pictureOf(message: unknown): Picture | null {
  if (typeof message !== 'object' || message === null) return null
  if (!('svg' in message && 'width' in message && 'height' in message)) {
    return null
  }
  const { svg, width, height } = message
  if (typeof svg !== 'string' || svg.length > heaviest) return null
  if (!isLength(width) || !isLength(height)) return null
  return { svg, width: Math.ceil(width), height: Math.ceil(height) }
}
