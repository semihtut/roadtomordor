# Product

**Road to Mordor** turns ordinary walks into Frodo & Sam's journey. The owner walks
in real life; the iPhone counts steps; every evening an iOS Shortcut sends the day's
total; the app moves them along the road from Bag End to Mount Doom.

## Users

One household: the owner and, optionally, more walkers (e.g. a spouse), each on their own iPhone with the app on the home screen (PWA).
Each walker has their own journey, settings and Shortcut. Everyone sees everyone else on the map (green markers) and on the Journey screen ("Anna is 12 km ahead of you").
Languages: English and Russian (switch in Settings; default from the phone language).

## Screens

1. **Journey**: today's place (scene picture + short story), km walked / to Mount Doom, today's steps vs. daily goal, next stop, Frodo & Sam comparison. Becomes the **Finale** at Mount Doom.
2. **Map**: the dark-and-gold Middle-earth map; the walked road in crimson, the rest dashed, a pulsing gold marker, other walkers in green, Frodo's marker in blue, labels for major places. Drag, pinch and double-tap zoom.
3. **Journal**: this week's bars with the goal line, every day with place and source (Shortcut / by hand), add or delete a day.
4. **Settings**: Shortcut status, language, start date, step length, daily walk (km), show Frodo, journey key, new journey, erase everything.
5. **Shortcut guide** (`/guide`): set-up steps, with the URL and key ready to copy.
6. **Arrival card**: pops up when a major place is reached.

## In scope / out of scope

- In: one journey at a time per walker, manual entry backup, offline viewing, bilingual text.
- Out for now: separate logins (one shared journey key per household), social features beyond the household, the walk back home to the Shire (a possible "return journey" later), Android/Google Fit.

## Principles

- Distances must feel achievable: see `JOURNEY-MATH.md` (5 km/day reaches Mount Doom in Frodo's 184 days).
- Short original texts in our own words. No long quotes from the books, no film imagery.
- It should feel like a storybook, not a fitness dashboard.
