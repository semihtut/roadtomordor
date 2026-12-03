# The route

`content/route.js` is the single source of truth. 35 waypoints, Bag End (0 mi) → Mount Doom (1,779 mi).

## A waypoint

```js
{
  id: 'weathertop',          // unique, kebab-case
  mi: 245,                   // miles from Bag End along the road; strictly increasing
  x: 380, y: 168,            // map units on the 900 × 1205 canvas
  scene: 'weathertop',       // public/scenes/<scene>.webp
  major: true,               // label on the map + arrival card
  labelSide: 'left',         // optional: label left of the dot (right edge of the map)
  name: { en, ru },          // full name
  short: { en, ru },         // optional short map label
  text: { en, ru },          // 1–2 sentences, original wording, present tense, second person welcome
}
```

## Rules

- Miles are popular atlas-style estimates, not canon. Keep the total at 1,779.
- Both languages for every text (tests fail otherwise). Russian names follow the common Kistyakovsky/Muravyov style (Бэг-Энд, Ривенделл, Заверть).
- After moving a point: `npm run map:debug` and look. The road is a Catmull-Rom curve through the points, so a badly placed point bends its neighbours too.
- `FRODO_TIMELINE` lists `[day, miles]`; miles must match waypoint miles at the same places.

Use the `add-waypoint` and `calibrate-map` skills.
