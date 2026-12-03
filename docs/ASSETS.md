# Assets

All artwork is generated with the **OpenArt MCP server**:
project **"Personal Project"**, folder **"Road to Mordor"**. Pass the project and folder on every generate call.

## Files

| Source (gitignored) | Output (committed) | How |
| --- | --- | --- |
| `assets-src/map/middle-earth.png` (4K, dark & gold) | `public/map/middle-earth.webp` (3000 w) | `npm run assets:optimize` |
| `assets-src/scenes/<scene>.jpg` | `public/scenes/<scene>.webp` (900 w) | same |
| `assets-src/icon/icon.png` | `public/icons/*` (192, 512, maskable, apple-touch) | same |

24 scenes exist: shire, bucklebury-ferry, old-forest, barrow-downs, bree, weathertop,
trollshaws, ford-of-bruinen, rivendell, caradhras, moria-doors, moria-halls, lothlorien,
anduin-argonath, amon-hen, emyn-muil, dead-marshes, black-gate, ithilien, minas-morgul,
cirith-ungol-stairs, shelobs-lair, mordor, final-ring.

## Style for new scenes

Painterly storybook illustration, dusk or night light, deep blues/purples with warm gold
highlights, two small hobbit silhouettes, no text, no film likenesses, 4:3 or 3:4,
plenty of quiet sky at the top (the Journey screen fades the bottom into the page).

## Rules

- Send every new image to the owner as a file (SendUserFile). OpenArt cards don't display in their app.
- Never replace the map without re-calibrating every waypoint (`calibrate-map` skill).
- The map is drawn on a 900 × 1205 canvas whatever its pixel size, so keep the aspect ratio.
