---
description: Code style conventions for this project
---

# Code Style

## TypeScript

- Strict mode always on, no `any` — use `unknown` + type guards instead
- Prefer `type` over `interface` unless extending
- No default exports except for config files (`vite.config.ts`, `eslint.config.js`)

## React

- File naming: kebab-case for files, PascalCase for component names
- One component per file

## Imports

- Absolute imports via `@/` alias, no relative `../../../`
- Group order: external packages → internal (`@/`) → relative → types

## Naming

- Booleans: `is`/`has`/`should` prefix (`isLoading`, `hasError`)
- Event handlers: `handleX` (component-local), `onX` (props)

## Formatting

- Prettier + ESLint enforced via pre-commit hook — don't argue with the formatter
- Max line length: 100 (soft limit, not enforced)
