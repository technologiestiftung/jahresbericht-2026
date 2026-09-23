# CLAUDE.md

Project instructions for [Claude Code](https://claude.com/claude-code). Claude reads
this file at the start of every session in this repository.

## Project

Website for the Technologiestiftung Berlin annual report 2026 (Jahresbericht). A single
static scrollytelling page, same setup as the 2025 report (`../jahresbericht-2025`).

- **Stack:** Vite 8, React 19, TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`), shadcn/ui (base-nova, Base UI)
- **Deployment:** Netlify (`netlify.toml`, static `dist/`; fonts are fetched at build time via `$FONTS_URL`)
- **Related repos / services:** none

## Commands

```bash
npm install          # install dependencies
npm run dev          # start the Vite dev server
npm run lint         # ESLint (flat config, typescript-eslint, react-hooks, jsx-a11y + prettier)
npm run format       # Prettier (incl. Tailwind class sorting)
npm run format:check # check formatting
npm run build        # type check + production build to dist/
npm run preview      # serve the production build locally
```

## Conventions

- Branch off `main`; open a pull request, never push to `main` directly.
- Write an issue before a larger pull request (see the Contributing section of the README).
- Conventional commits (`feat:`, `fix:`, `chore:`, `docs:`).
- Source lives in `src/`: entry `main.tsx`, page `app.tsx`, `sections/` (page sections in
  page order), `components/` (shared components; shadcn in `components/ui`), `icons/` (SVGs,
  imported as components via `?react`), `lib/`. `@/` resolves to `src/`.
- **All text lives in `src/content.js`** (types in `src/content.d.ts`), including button
  labels and aria labels under `labels`. Text fields may contain HTML; render them with
  `RichText` (`src/components/rich-text.tsx`), never with `dangerouslySetInnerHTML` directly.
  Images live in `public/assets/` and are referenced from the content file.
- Tailwind v4 is configured CSS-first in `src/index.css` (`@theme`), there is no
  `tailwind.config.ts`. `--spacing` is fixed at 4px (html font-size is 14px), so `p-6` = 24px.
- Layout and styles are a 1:1 port of the 2025 report; breakpoints `md` 768px, `smaller`
  1120px, `xl` 1280px.
- `cn` comes from `@/lib/utils`, which registers the custom `--text-*`, `--radius-*` and
  `--shadow-*` tokens with the class merger. Add new tokens there too. After
  `npx shadcn@latest add <name>`, change the generated `import { cn } from "cn"` to
  `import { cn } from "@/lib/utils"`.
- Fonts (Clan Pro, Source Serif Pro) are licensed and not in the repo. Netlify downloads them
  via `$FONTS_URL` into `public/fonts/`; for local development put the `.woff` files there.

## Data protection (TSB)

The Technologiestiftung Berlin rules apply to everything typed into Claude. Do **not**
paste into a prompt, a file, or a commit:

- personal data of citizens, colleagues, or third parties (Art. 9 GDPR data, HR data,
  salaries, CRM and Personio contacts, case files from administrative processes)
- secrets of any kind: API keys, tokens, passwords, certificates, `.env` contents
- unpublished strategy papers, tender documents before award, unpublished research

Secrets belong in environment variables or a secrets manager, never in the repository.
Everything Claude produces for external use is reviewed by a human before it is sent or
published. Questions or an accidental disclosure: compliance@ts.berlin.

## Notes for Claude

- Ask before adding a new dependency; run `npm audit` / `pip audit` on anything new.
- Use parameterised queries for all database access.
- Do not invent facts, legal references, or figures — say when something needs checking.
