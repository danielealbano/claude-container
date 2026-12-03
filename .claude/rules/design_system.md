---
paths:
  - "**/web/**/*.tsx"
  - "**/web/**/*.ts"
  - "**/web/**/*.css"
---

# Design System — ABSOLUTE RULES

How the interface is styled. **THE LOOK IS OPEN** (`docs/DECISIONS.md` 7.11): palette, type, radii, light or dark are not
ruled, and you MUST NOT choose them — ASK. The rules below hold whatever the look becomes; once it is ruled, this file
gains its tokens (§2) and its components (§3).

## 1) Principles

- **DO NOT COMPLICATE THE EXPERIENCE** (`docs/DECISIONS.md` 1.2): an internal tool for authorised colleagues. No step
  or confirmation the user did not ask for.
- **TAILWIND ONLY.** No CSS file but `src/index.css` (the theme, the fonts, the keyframes, the base layer); no inline
  `style` except values computed at runtime (a size, a position, a delay).
- **TOKENS FOR COLOURS.** `src/index.css` clears Tailwind's palette (`--color-*: initial` in `@theme`) and names every
  colour the interface uses. Every colour in a class is one of those tokens, NEVER an arbitrary value; alpha goes
  through the token (`bg-<token>/12`).
- **ONE COMPONENT PER ELEMENT** (`react.md` §2): an element that appears more than once is one component with props;
  its variants are named variants of that component, NEVER class lists restated where it is used.
- **ICONS** are lucide-react; an icon-only control has an `aria-label`.
- **ACCESSIBLE.** Everything clickable is reachable by keyboard, focus is ALWAYS visible, every input has a label.
- **MOTION** only under `motion-safe:`; `prefers-reduced-motion: reduce` stops every animation.
- **THE CAPS ARE VISIBLE** (`docs/DECISIONS.md` 7.6): space usage and the caps are shown, so that the user is aware of
  them. A figure that cannot be read is a dash (2.5), NEVER an error.

## 2) Tokens (`src/index.css`, `@theme`)

OPEN (`docs/DECISIONS.md` 7.11). No token exists yet.

## 3) Components

OPEN with the look. `components/ui/` holds the shadcn primitives, themed ONLY through the tokens; `components/` holds
the composed components (`react.md` §2).
