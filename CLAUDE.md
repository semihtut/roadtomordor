@AGENTS.md

# Road to Mordor — guide for Claude

A personal iPhone PWA: the owner's real daily steps (sent by an iOS Shortcut)
move them along Frodo & Sam's road from Bag End to Mount Doom on a dark-and-gold
map of Middle-earth. One user, two languages (English, Russian).

Start with the doc that matches the task. Don't re-read everything.

| Doc | Read it when |
| --- | --- |
| `docs/PRODUCT.md` | you need to know what the app is for and what's in or out of scope |
| `docs/ARCHITECTURE.md` | you're touching code: folders, data flow, API |
| `docs/JOURNEY-MATH.md` | you're touching distances, the scale, the Frodo comparison or steps |
| `docs/ROUTE.md` | you're adding or moving waypoints, or changing texts |
| `docs/DESIGN.md` | you're touching UI: tokens, type, screens |
| `docs/ASSETS.md` | you're making images (OpenArt MCP) or changing the map/scenes |
| `docs/SHORTCUT.md` | you're changing the iOS Shortcut or the `/api/steps` contract |
| `docs/DEPLOY.md` | you're deploying (Vercel + Upstash Redis) or setting env vars |

## Commands

```bash
npm run dev            # http://localhost:3000 (stores data in .data/journey.json)
npm test               # pure logic tests (node --test) — run after any lib/ or content/ change
npm run build          # must pass before every commit
npm run screens        # phone screenshots of every screen → .data/screens/ (needs a build first)
npm run screens -- --lang ru
npm run map:debug -- --km 900   # route + waypoint ids + marker over the map → .data/map-debug.jpg
npm run assets:optimize         # assets-src/ → public/ (webp, icons)
```

## Rules

- **Next.js 16.** Read `node_modules/next/dist/docs/` before using an API you're not sure of. JavaScript, ESM, App Router.
- **Every UI string is in `lib/i18n.js` in BOTH `en` and `ru`.** Place names and stories are in `content/route.js`, also in both. Never hard-code visible text in a component.
- **`lib/journey.js` stays pure** (no React, no I/O). Screens derive every number from `summarize()`. Add a test in `tests/` for any math change.
- **Distances shown are Middle-earth km; steps are real steps.** Convert with `scaleFor()` / `stepsForMeKm()` only. See `docs/JOURNEY-MATH.md`.
- **Images come from the OpenArt MCP server** (project "Personal Project", folder "Road to Mordor"). Originals go in `assets-src/` (gitignored); run `npm run assets:optimize`. Send new images to the owner as files: OpenArt cards don't display in their app.
- **No secrets in the repo.** `JOURNEY_KEY` and Redis tokens live only in env vars; `.env.example` holds names only.
- Talk to the owner in English. They may write in Turkish or Russian.
- Show the owner screenshots (`npm run screens`) after visible UI changes.

## Agents and skills

Subagents live in `.claude/agents/`. Use them for focused work, and run them in parallel when tasks don't touch the same files:

| Agent | Owns |
| --- | --- |
| `cartographer` | `content/route.js` coordinates, map calibration, route geometry |
| `lore-writer` | bilingual place names and stories, `lib/i18n.js` wording |
| `scene-artist` | new scenes, icons and maps via the OpenArt MCP server |
| `ui-builder` | `app/`, `components/`, `app/globals.css` |
| `qa-tester` | tests, build, screenshots in both languages; reports problems, doesn't fix UI |

Skills in `.claude/skills/` are step-by-step recipes: `add-waypoint`, `generate-scene`,
`calibrate-map`, `check-screens`, `sync-debug`.

Typical parallel split for a new place: `lore-writer` (texts) + `scene-artist` (picture),
then `cartographer` (position), then `qa-tester`.

## MCP servers

- `next-devtools` (`.mcp.json`): Next.js docs, dev-server errors and routes.
- `playwright` (`.mcp.json`): drive the app in a phone-size browser.
- **OpenArt**: an account connector, not in `.mcp.json`. Use it for all artwork.
