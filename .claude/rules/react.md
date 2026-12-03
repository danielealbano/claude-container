---
paths:
  - "**/web/**"
---

# React Rules — ABSOLUTE RULES

These rules apply to ANY React frontend where this file is present. They are **VERY STRICT and ABSOLUTELY NON-NEGOTIABLE**!
Project-specific details (directories, commands, gates, ports) live in the project-specific rule file; visual rules live in `design_system.md`.

## 1) Stack — ABSOLUTE

| Concern | Tool | Rule |
|---|---|---|
| Language | TypeScript, `strict`, no `any`, no `@ts-ignore` | Types come from the generated API client wherever the data crosses the API |
| UI | React 19 function components, hooks only | No class components, no `forwardRef`, no default exports except route files |
| Build | Vite; the production build is embedded in the backend binary | Dev server proxies the API path to the backend (same origin) |
| Styling | Tailwind CSS v4 + shadcn/ui (Base UI primitives) | Tokens and components per `design_system.md`; no inline styles except values computed at runtime (sizes, positions, delays), no arbitrary colors |
| Routing | TanStack Router, file-based routes, typed search params | Filters, pagination and sorting live in search params, never in component state |
| Server state | TanStack Query through hooks generated from the OpenAPI spec | No hand-written fetch calls; no server data copied into local state |
| Forms | React Hook Form + zod schemas generated from the OpenAPI spec | Hand-written zod only for UI-only rules the API cannot express |
| API client | orval-generated client + ONE wrapper module | The wrapper owns base URL, same-origin credentials, the CSRF header, problem-details parsing, 401 handling and retries |
| i18n | react-i18next, English base, one JSON per language and namespace | Every user-visible string through `t()`; API error codes are translated by the frontend |
| Icons | lucide-react + the project's SVG icon components | NEVER inline SVG paths in pages or features |
| Tests | Vitest, Testing Library (`user-event`, `jest-dom`), MSW with handlers generated from the OpenAPI spec | NO browser automation; route-level tests run against the MSW fake server |
| Quality | Oxlint (`.oxlintrc.json`: the ESLint core, TypeScript and React rules, the hooks and react-refresh ones included), Prettier (+ Tailwind plugin), `tsc` of TypeScript 7 (tsgo) | ZERO findings, warnings included; NEVER `oxlint-disable` or `eslint-disable`, `prettier-ignore` or `@ts-expect-error` without the user's explicit approval |
| Packages | npm, `package-lock.json` committed, exact versions, Node pinned by `.nvmrc` | Latest stable version checked on the registry before adding anything (`npm view <pkg> version`) |

## 2) Architecture — ABSOLUTE RULES

- **REUSABLE COMPONENTS — SACRED, ABSOLUTE, MANDATORY.** Any element that appears more than once (input, button, card, table, pagination, badge, modal, page header, sidebar item, empty state) is ONE component with props. Pages and features compose components; they NEVER restate markup or utility-class lists.
- Layout: `components/ui/` holds the shadcn primitives (generated, themed through tokens, edited only to apply `design_system.md`, to replace their icon imports with lucide-react and to remove the parts nothing uses); `components/` holds the composed components; `features/<feature>/` holds that feature's routes, hooks and API usage; `api/generated/` is generated code and is NEVER edited by hand; `lib/` holds the API wrapper, i18n setup and shared helpers.
- One component per file, named like the file; props typed with an `interface`; no prop drilling deeper than two levels (compose or use context).
- Errors: every API error is a Problem Details object. ONE shared hook maps `errors[].field` to the form's `setError` with the translated `code`; generic errors (5xx, network, 403) go to ONE shared handler (toast). Features NEVER parse error bodies themselves.
- Loading, empty and error states are MANDATORY on every data view, through the shared components.
- Accessibility: every input has a label, every icon-only button an `aria-label`, everything reachable by keyboard (the primitives already are; do not break them).
- No dead code, no TODOs, no commented-out code; the NO COMMENTS rule of `agent.md` applies.

## 3) Testing — ABSOLUTE RULES

- Tests are MANDATORY for every change; `*.test.ts(x)` next to the code.
- "Run the tests" means `vitest run`; a test is one `it()` with Arrange-Act-Assert; tests are deterministic, order-independent and clean up after themselves.
- Components and hooks: Testing Library, querying by role and label, interacting with `user-event`; NEVER snapshot tests.
- Routes and flows: render the route tree with the real router, Query client and i18n against MSW handlers generated from the OpenAPI spec; override handlers per test for error paths.
- Generated code is not tested; the wrapper module, hooks, components and routes are.

## 4) Quality Gates — ABSOLUTE

A change is DONE ONLY if `tsc` reports ZERO errors, Oxlint and Prettier report ZERO findings, every test passes and `vite build` succeeds. Which commands run when, and in which order, is defined ONLY in the project-specific rule file. Broken tests and lint failures are fixed immediately, even when unrelated.
