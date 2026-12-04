---
paths:
  - "**/web/**/*.tsx"
  - "**/web/**/*.ts"
  - "**/web/**/*.css"
---

# Design System — ABSOLUTE RULES

How the interface is styled. **THE LOOK IS RULED** (`docs/DECISIONS.md` 7.11, 7.15): a modern textual interface, light
and dark. You MUST NOT add a colour, a typeface, a radius or a kind of shadow to it — ASK. A pattern the components page
does not show yet (`showcase.html`, `src/features/showcase/`) is added there FIRST, then used by a screen.

## 1) Principles

- **DO NOT COMPLICATE THE EXPERIENCE** (`docs/DECISIONS.md` 1.2): an internal tool for authorised colleagues. No step
  or confirmation the user did not ask for.
- **TAILWIND ONLY.** No CSS file but `src/index.css` (the theme, the fonts, the keyframes, the base layer); no inline
  `style` except values computed at runtime (a size, a position, a delay). Two things Tailwind cannot reach carry
  their own style, written ONLY with the tokens: the editor of a text file (`src/lib/codeView.ts`) and the frames
  of a diagram (`src/lib/diagramFrame.ts`).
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

- **Colours**, each with a light and a dark value: `ground` (the page), `field` (inputs), `surface`, `raised` (hover,
  checked), `line` (controls, rows), `line-strong` (frames), `ink`, `ink-2`, `ink-3` (ONE ink colour, three strengths),
  `accent` and `accent-ink` (the yellow and the text on it), `danger` and `danger-ink` (red, for danger ALONE), `shade`
  (the dots of the shadow), `term-*` (the terminal), `code-keyword`, `code-string` and `code-value` (the syntax of a
  text file and the categories of a diagram, NOWHERE else; 4.6). NO other hue.
- **Type**: JetBrains Mono for everything; sizes `display`, `title`, `heading`, `body`, `small`, `term`, NOTHING smaller
  than `small`; regular and medium weights, semibold for titles.
- **Radius**: `edge` alone.
- **Shadow**: dotted, to the right and below, the SAME on boxes (`Halftone`) and on buttons (the `edge-dots` utility).
  NO `shadow-*`.
- **Mode**: `data-mode` on the root element with the `dark:` variant. The user picks a theme, light, system or dark
  (7.18, `ThemeField`); `src/lib/mode.ts` remembers the theme and gives the mode, system following the device.

## 3) Components

- `components/ui/` holds the shadcn primitives, themed ONLY through the tokens; `components/` holds the composed
  components (`react.md` §2).
- **Lines**: heavy on frames (`Panel`, its title on the border), thin on controls and rows.
- **Layout** (`docs/DECISIONS.md` 7.15): full width up to a maximum, left aligned; `AppShell` shows the sidebar on a
  wide screen, a top bar and a bottom bar on a narrow one. Lists are drawn as rows (`Row`, `RowLink`).
- **No windows** (`docs/DECISIONS.md` 7.18): a form or a list opens in the page, in the box of the list it belongs
  to, NEVER in a modal window. The ONE modal is `ConfirmDialog`, before a project is deleted (4.2), ALWAYS with a
  message. A menu of actions and a notice are not windows.
- **Adding** (7.18): the Add button of a list sits in the list's box (`AddButton`) and opens the form as its first row
  (`AddRow`), as editing opens under its row. NEVER a form left open beside the list.
- **Rows** (7.18): the action of a row sits on its right, the same width down the list (`Button size="row"`). A row
  shows a state ONLY when it needs the user (a sign-in required, an error), NEVER "signed in" or "logged in".
- **Files** (4.6, 7.18): `UploadButton` picks files or a folder, `FileDrop` takes what is dropped on it, with NO message
  asking for it. `FileView` shows an opened file by its kind (`PdfView`, `MarkdownView`, `HtmlView`, `OfficeView`,
  `TextView`) in the box of the list, in the place of the list. `TextView` shows any file whose first bytes are text
  (`src/lib/textSniff.ts`) in `CodeView`, the read-only editor, and ONLY the first 2 MB of it, under a `Notice` that
  says so. `MarkdownDiagram` draws a `mermaid` block of a Markdown
  file in a sandboxed frame and shows it in a frame with no scripts, NEVER in the page itself. The document keeps its
  own colours; everything around it uses the tokens. `OfficeView` frames Microsoft's viewer, sandboxed and with no
  referrer; a refused frame gives way to a `Notice`. The actions of an opened file sit together in the box's action
  group (back, download and, for an Office file, `OpenInTabButton`); its size and change time sit UNDER its path (the
  `note` of `Breadcrumbs`).
- **No explanations** (7.18): a page and a box carry NO text under the title that explains them, a field NO hint, a
  choice and a switch NO line under their label, a box NO note at its bottom. What the user acts on stays: the
  instructions of a sign-in step, the message of the modal, an empty list, an error, a notice.
- **A choice among a few** in a row of settings is `SegmentedField`: the label, then a `SegmentedControl`, which goes
  under the label where the row is narrow. A yes or no is `SwitchField`.
- **Icons to choose** (4.1): `IconField` shows the chosen icon and opens `IconPicker` under it, in the form:
  `SearchField`, the groups (`SegmentedControl` with `iconsOnly`) and the icons of one group (`ToggleGroup` of
  `ToggleTile`: one tab stop, the arrows move between the icons). The set is `src/lib/iconSet.ts`; the names and the
  search words of its icons are in the locale file.
- **The header of a session** (7.18, `CompactHeader`): its actions sit at the right end of the line of the project
  name; it shows NO account and NO state. The state is a marker in the Claude Code tab (`SessionDot`), ONLY while the
  session works or needs the user.
- **Visual cues** (7.18): an icon takes the place of a text label wherever the icon is clear (`Mark`, `Stat`, the icons
  of the tabs), ALWAYS with an accessible label.
- **On a phone too**: every screen is checked at phone width, light and dark: nothing scrolls sideways, and a tap target
  is at least 44px high and wide. Tabs scroll inside their strip, the active one in view. What is not the priority of
  a screen goes in a `Fold`, a box that opens and closes on a phone and stays open on a wide screen.
