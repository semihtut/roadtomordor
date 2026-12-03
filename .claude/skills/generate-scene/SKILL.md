---
name: generate-scene
description: Generate a place illustration with the OpenArt MCP server and install it as public/scenes/<name>.webp. Use when a waypoint needs a new or better picture.
---

# Generate a scene

1. Read `docs/ASSETS.md` (style + rules).
2. Write a prompt: place, time of day, mood, two small hobbit silhouettes, "painterly storybook illustration, deep blue and purple night with warm gold highlights, no text". Leave quiet sky at the top; the bottom third will be faded.
3. Generate with the OpenArt MCP server in project **Personal Project**, folder **Road to Mordor**. Make 2–4 options if credits allow (check `openart_model_cost` first).
4. Download the chosen image to `assets-src/scenes/<name>.jpg`.
5. `npm run assets:optimize` → `public/scenes/<name>.webp`.
6. **Send the images to the owner with SendUserFile** and let them choose; OpenArt cards don't show in their app.
7. Point the waypoint's `scene` at `<name>`; `npm run screens` to see it on the Journey screen.
