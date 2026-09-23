---
paths:
  - "src/**/*.tsx"
---

# React / Vite Conventions

- Single-page app, no router: sections live in `src/sections/` and are rendered in `src/app.tsx`
- All text comes from `src/content.js` — never hardcode copy, labels or alt texts in components
- HTML from the content file is rendered via `RichText` only
- SVG icons: import as components via `?react` (vite-plugin-svgr)
- Static assets (images, fonts) go in `public/`, referenced with absolute paths
- Responsive differences: prefer rendering both variants and switching with `md:`/`xl:` classes over
  reading `window.innerWidth` in render
