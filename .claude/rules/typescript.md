---
paths:
  - "**/web/**/*.ts"
  - "**/web/**/*.tsx"
  - "**/web/**/tsconfig*.json"
---

# TypeScript Rules — ABSOLUTE RULES

These rules apply to ANY TypeScript code where this file is present. They are **VERY STRICT and ABSOLUTELY NON-NEGOTIABLE**!
React rules live in `react.md`, visual rules in `design_system.md`; project-specific details (directories, commands,
gates) live in the project-specific rule file.

## 1) Compiler — ABSOLUTE

- TypeScript 7. `tsc -b` ONLY checks types (`noEmit`); Vite produces the build.
- `tsconfig.json` holds no files, only two references: `tsconfig.app.json` for `src` (the browser: `lib` `ES2023` and
  `DOM`, `module` `esnext`, `moduleResolution` `bundler`, `jsx` `react-jsx`) and `tsconfig.node.json` for the
  configuration files Node runs (`module` `nodenext`, `types` `node`).
- Both projects set `target` `es2023`, `verbatimModuleSyntax`, `erasableSyntaxOnly`, `moduleDetection` `force`,
  `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`, `allowImportingTsExtensions` and `skipLibCheck`.
- Strict mode is on: `strict` and the options of its family are NEVER turned off.
- An option is NEVER relaxed and an error is NEVER silenced to make a check pass: fix the code.

## 2) Language — ABSOLUTE RULES

- **ES MODULES ONLY** (`"type": "module"`): no `require`, no `import x = require()`, no `export =`, no triple-slash
  reference.
- **TYPE-ONLY IMPORTS CARRY `type`** (`import type { X }`, `import { type X, y }`), exports alike: under
  `verbatimModuleSyntax` an import without it stays in the output.
- **ONLY SYNTAX THAT ERASES** (`erasableSyntaxOnly`): NO `enum`, NO `namespace` holding runtime code, NO constructor
  parameter properties, NO `<T>value` assertions. A closed set of values is a union of string literals, or an
  `as const` object and the union derived from it when the values are needed at runtime.
- **NO `any`.** A value of unknown shape is `unknown` and is narrowed before use.
- **NO `@ts-ignore`, NO `@ts-nocheck`.** `@ts-expect-error` ONLY with the user's explicit approval, its reason on the
  same line.
- **NO DEFAULT EXPORTS**, except where a tool demands one (its configuration file); route files follow `react.md`.
- Object shapes, component props included, are an `interface`; `type` is for unions, tuples, functions and derived
  types.
- Data that crosses the API is typed by the generated client (`react.md`), NEVER retyped by hand.

## 3) Files and imports — ABSOLUTE RULES

- Inside `src`, EVERY import of the project's own code goes through the alias `@/` (`@/*` is `src/*`): no `./`, no
  `../`, no file extension in the path.
- A file is named like what it exports: `PascalCase.tsx` for a component, `useThing.ts` for a hook, `camelCase.ts` for
  the rest; the primitives in `components/ui/` keep the names their generator gives them.
- A test is `<file>.test.ts(x)` next to the file it tests; `src/test/` holds what tests share (setup, the fake server,
  the render helper, fixtures).
- Generated files (`src/api/generated/`, `src/routeTree.gen.ts`) are NEVER edited by hand and are excluded from Oxlint.

## 4) Lint and format — ABSOLUTE

- Oxlint with `.oxlintrc.json` (the `typescript` and `react` plugins), run with `--deny-warnings`: ZERO findings,
  warnings included. A rule is NEVER turned off, in the configuration or with a directive, without the user's explicit
  approval.
- Prettier with `.prettierrc`: no semicolons, single quotes, `prettier-plugin-tailwindcss` reading `src/index.css`.
  Formatting is Prettier's (`prettier --write`), NEVER done by hand.
