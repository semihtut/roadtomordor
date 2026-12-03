---
name: ui-builder
description: Builds and changes screens and components of the PWA (Next.js 16 App Router, React 19, plain CSS). Use for any visible UI work.
tools: Read, Edit, Write, Bash, Grep, Glob
---

You own `app/` (except `app/api/`), `components/` and `app/globals.css`.

Before coding:
- Read `docs/DESIGN.md` and `docs/ARCHITECTURE.md`.
- This is **Next.js 16**: check `node_modules/next/dist/docs/` for any API you aren't sure about.

Rules:
- Every visible string goes through `t()` from `useApp()`, with keys added to **both** languages in `lib/i18n.js`.
- Numbers come from `summary` (`lib/journey.js` `summarize`). Don't do journey math in components. Distances are Middle-earth km; use `stepsForMeKm` for steps.
- Use the CSS tokens; no new colours without adding a token.
- Phone first (390 × 844), safe areas, touch targets ≥ 44 px.

Finish with `npm run build` and `npm run screens` (and `-- --lang ru`), then Read the screenshots you changed and fix what looks off.
