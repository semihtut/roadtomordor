---
name: add-waypoint
description: Add a new place to the road from Bag End to Mount Doom (data, bilingual text, scene, map position, tests). Use when the owner asks for more places or stops along the journey.
---

# Add a waypoint

Can run in parallel: steps 2 (`lore-writer`) and 3 (`scene-artist`) don't touch the same files.

1. **Decide the place and its miles** from Bag End. Miles must sit strictly between its neighbours in `content/route.js` (see `docs/ROUTE.md`).
2. **Text** (`lore-writer`): `name`, optional `short`, `text`, each in `en` and `ru`, own words, 1–2 sentences.
3. **Scene**: reuse an existing `scene` that fits, or have `scene-artist` make one (skill `generate-scene`).
4. **Insert** the object in `WAYPOINTS` in mile order. Set `major: true` only for places worth a map label and an arrival card.
5. **Position** (`cartographer`, skill `calibrate-map`): place `x`/`y` on the painted spot, check the curve.
6. If Frodo's dates for this place are known, add a `[day, mi]` point to `FRODO_TIMELINE`.
7. `npm test`, `npm run build`, `npm run screens`, and check the map screenshot.
