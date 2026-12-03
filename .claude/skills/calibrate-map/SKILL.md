---
name: calibrate-map
description: Check and fix where waypoints and the road sit on the Middle-earth map image. Use after moving/adding waypoints, replacing the map, or when the marker looks off.
---

# Calibrate the map

1. `npm run map:debug` → Read `.data/map-debug.jpg` (grid every 50 map units, ids + miles, gold dashed road).
2. For each wrong dot, read its intended spot off the grid and edit `x`, `y` in `content/route.js`.
3. If the road loops or crosses itself, nudge the neighbouring points. The curve passes through every point.
4. Labels near the right edge: set `labelSide: 'left'`.
5. Spot-check the marker: `npm run map:debug -- --km 1200` (Middle-earth km).
6. Repeat until it looks right; then `npm test` (it checks routePath starts at Bag End and points are on the canvas).
7. New map image? Keep the 900 × 1205 aspect ratio (or update `MAP` in `content/route.js`) and recalibrate **every** point.
