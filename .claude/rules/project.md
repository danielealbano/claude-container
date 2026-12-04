# claude-container — Project Rules

This folder holds an internal web application wrapped around the Claude Code CLI: signed-in colleagues list, start, stop
and open Claude Code sessions in a browser terminal, inside projects they share (`docs/DECISIONS.md` 1.1, 2.1). The
only code so far is the interface, drawn on made-up data (7.17): `docs/WORKLIST.md` orders the work.

## Working Policy — ABSOLUTE (this project)

- **`docs/DECISIONS.md` IS THE LIVE DECISIONS LOG**: a ruling goes in the moment the user makes it, compact but complete,
  in the user's words, replacing the entries it overrides; superseded text is DELETED. SACRED.
- **THE USER DECIDES.** An entry tagged OPEN, READING, PROPOSED or DEFERRED is NOT a ruling: you MUST NOT resolve it by
  assumption, nor present it as decided — ASK.
- **NEVER ASK WHAT IS ALREADY ANSWERED** (`agent.md`): a question answered by `docs/DECISIONS.md`, this file or the
  user's words is applied, NEVER asked. SACRED.
- **DO NOT COMPLICATE THE EXPERIENCE** (`docs/DECISIONS.md` 1.2): the users are authorised colleagues. You MUST NOT
  propose an approval step, a confirmation or a restriction between members; a real risk is stated ONCE. SACRED.
- **WORK ON `main`** (`docs/DECISIONS.md` 1.6): commit and push on `main` directly; NO branches at the moment. SACRED.
- **NO PLANS, FOR NOW** (`docs/DECISIONS.md` 1.7): `development_pipeline.md` is dormant; discuss, then implement
  directly, with the item of `docs/WORKLIST.md` as guideline. SACRED.
- **TOOLING UP TO DATE** (`docs/DECISIONS.md` 7.14): every tool and dependency is at its latest stable version, checked
  on its registry in the same turn it is added or raised, NEVER copied from the reference repository's pins. SACRED.
- **THE REPOSITORY IS PUBLIC** (`docs/DECISIONS.md` 1.6): NOTHING private goes into a file or a commit: no local path, no
  name of a private repository or of a company, no address, no secret.
- **THE CLI IS AN EXTERNAL SYSTEM** (`agent.md` §1bis): every behaviour of the Claude Code CLI the design relies on is a
  "Basis" line in `docs/DECISIONS.md` saying what was tested or which document states it. A new one is tested or cited
  BEFORE anything is built on it, and is tested again on every CLI version the session image ships.
- **NO REAL LOGIN IN TESTS**: a real Claude login is NEVER copied into a test folder and its tokens are NEVER printed;
  tests use made-up logins. The one test with a real login is DEFERRED (`docs/DECISIONS.md` 1.8): it runs ONLY when the
  user asks.
- All other `agent.md` rules hold.

## MANDATORY: Read These First

1. **`docs/DECISIONS.md`** — what is DECIDED and what is OPEN.
2. **`docs/WORKLIST.md`** — the work still to do, in order, the rulings it needs and the proofs it owes.

Keep this file accurate but CONCISE (reference the canonical docs).

---

## Tech Stack

The numbers name entries of `docs/DECISIONS.md`.

| Concern | Choice |
|---|---|
| Backend | Go; two separate commands, the web application and the FUSE server (7.1, 7.2); the tooling of the reference repository's server (7.13) |
| API | an OpenAPI contract written first; the Go server and the web client generated from it (7.12) |
| Frontend | Vite, React, Tailwind, TanStack Query and Router, Lucide, in `platform-web/web/` (7.16), embedded in the web application; set up as the reference repository's frontend (7.1, 1.5); PDF.js, react-markdown, Mermaid, CodeMirror and, for Office files, Microsoft's viewer in a frame show opened files (4.6); NO tests and NO TanStack Query until the server exists (7.17) |
| Sessions | the Claude Code CLI, unmodified, as background sessions with Remote Control (2.2, 5.1, 5.8) |
| Containers | one per session, through a provider: Kubernetes, Docker, Podman (5.5, 7.3) |
| Storage | a volume per user and per project, through a provider: `directory-local`, `directory-k8s`, `lvm-k8s` (6.6, 7.4) |
| Data | no database: the volumes and their metadata (7.7) |
| Credentials | at user level only; `.credentials.json` served by the FUSE server inside the session container (4.4, 6.3, 6.4) |
| Sign-in | Google OAuth and Microsoft Entra, each behind a flag (3) |
| Mail | the reference repository's mailer package (4.8, 7.9) |
| Cluster | k3s, LINSTOR for the volumes (7.5) |
| Repository | public GitHub, `gh` CLI; licensed `AGPL-3.0-or-later` (1.6, 1.9) |

---

## Hard Project Invariants

- The CLI binary runs unmodified; usage figures come from its state files, NEVER from Claude.ai APIs (2.2, 2.5).
- A figure that cannot be read shows a dash; reading it NEVER fails anything (2.5).
- A session's name, folder and state are read from the CLI's files, NEVER through `claude agents` (5.3).
- A chat file is read from its end, in 64 KB blocks and 8 MB back at most, NEVER whole (5.18).
- NO database (7.7).
- NO credential at project level; users NEVER share a container (4.4, 5.5).
- NO `claude setup-token` (6.2).
- The virtual credentials file covers ONE file, NEVER the whole Claude home; Claude NEVER holds the mount right (6.3,
  6.4).
- Git authentication happens inside the session, NEVER in the web application (6.7).

---

## Repository Layout

`README.md` (the public presentation, kept current with `docs/DECISIONS.md`), `LICENSE`, `.gitignore`, `.claude/` (rules,
reviewer agents, settings), `docs/` (`DECISIONS.md`, `WORKLIST.md`) and `platform-web/web/`, the frontend (7.16). The Go
side of the layout is set by the first worklist item and described here then.

`platform-web/web/src/`: `components/ui/` (primitives), `components/` (composed components), `features/<feature>/`
(the screens), `routes/` (file routes), `demo/` (the made-up data, 7.17), `hooks/`, `lib/`, `locales/en.json`. Two entry
pages: `index.html`, the interface, and `showcase.html`, the components page on which the look is aligned (7.11).

---

## Commit Scopes

`<folder>/<aspect>` for code, `docs`, `core` (`.claude/`, root files), `deps`.

---

## Standard Commands

The root `Makefile` becomes the authoritative command surface with the first worklist item, and every target MUST be
listed here. Until then, in `platform-web/web/`, with the Node of its `.nvmrc`:

| Command | What it does |
|---|---|
| `npm run lint` | Oxlint, warnings denied, then the Prettier check |
| `npm run typecheck` | `tsc -b` |
| `npm run build` | `tsc -b`, then the interface into `dist/` |
| `npm run build:showcase` | `tsc -b`, then the components page into `dist-showcase/` |
| `npm run format` | Prettier, writing |
| `npm run dev` | the Vite development server |

The gates of the frontend are lint, typecheck and the two builds, with ZERO warnings. Both builds copy the fonts, character maps and decoders of PDF.js into `pdfjs/` beside the page. A new or renamed route file needs
`npx vite build` once before `tsc`, since the build writes `src/routeTree.gen.ts`. Every long-running command goes
through `tee` to `/tmp/claude-container-<target>.log` (`agent.md` §5).

### Mermaid validation

```bash
. "$NVM_DIR/nvm.sh" && python3 -c "
import re, subprocess, sys, json, tempfile, os
cfg = tempfile.NamedTemporaryFile(mode='w', suffix='.json', delete=False); json.dump({'args': ['--no-sandbox']}, cfg); cfg.close()
blocks = re.findall(r'\x60\x60\x60mermaid\n(.*?)\n\x60\x60\x60', open(sys.argv[1]).read(), re.DOTALL)
failed = False
for i, block in enumerate(blocks):
    path = f'/tmp/mermaid_validate_{i}.mmd'; open(path, 'w').write(block)
    r = subprocess.run(['npx', '--yes', '@mermaid-js/mermaid-cli', '-p', cfg.name, '-i', path, '-o', f'/tmp/mermaid_validate_{i}.svg'], capture_output=True, text=True, timeout=60)
    print(f'Chart {i}: ' + ('OK' if r.returncode == 0 else 'FAILED')); failed |= r.returncode != 0
    if r.returncode != 0: print(r.stderr[:500])
os.unlink(cfg.name); sys.exit(1 if failed else 0)
" <file.md>
```

---

## Key Conventions

- **Documents**: rulings go into `docs/DECISIONS.md`, finished work is deleted from `docs/WORKLIST.md`. The user's chat
  panel does NOT render Mermaid: diagrams go in Markdown files only.
- **Reference repository** (`docs/DECISIONS.md` 1.5): private and read-only; NEVER changed, NEVER named in this
  repository (its location is in the local memory notes), NEVER a source of rulings for this project beyond the
  frontend setup, the Go tooling and the mail code.

---

## Rule Map

| Concern | Rule file |
|---|---|
| Agnostic agent behavior, git, reviews, subagents, communication | `agent.md` |
| Plan-driven development pipeline (dormant: `docs/DECISIONS.md` 1.7) | `development_pipeline.md` |
| Go language, testing, package structure (path-scoped) | `go.md` |
| React frontend (path-scoped) | `react.md` |
| TypeScript (path-scoped) | `typescript.md` |
| Design system (path-scoped) | `design_system.md` |
| Project context (this file) | `project.md` |
