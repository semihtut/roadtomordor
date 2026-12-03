# Journey math

All of it is in `lib/journey.js` (pure, tested in `tests/journey.test.js`).

## The scale: why the road is shorter than Tolkien's

| | Value |
| --- | --- |
| Real road, Bag End → Mount Doom | 1,779 mi ≈ **2,863 km** (`TOTAL_KM`) |
| Frodo & Sam's time | **184 days** (23 Sep → 25 Mar, `FRODO_DAYS`) |
| Walking it for real at 5 km/day | 573 days, too long to stay fun |

So the road is **scaled**. The owner picks a realistic daily walk (`settings.dailyKm`,
default **5 km**). The scale makes that daily walk finish the road in Frodo's 184 days:

```
scale = TOTAL_KM / (dailyKm × FRODO_DAYS)     // 2,863 / (5 × 184) = 3.11
Middle-earth km = real km × scale
real km         = steps × stepLength / 1000    // stepLength default 0.70 m
```

At the defaults:

| | |
| --- | --- |
| 1 real km | 3.11 km in Middle-earth |
| Daily goal | 5 km ≈ **7,143 steps** (`summary.dailyGoal`) |
| Whole journey | 920 real km ≈ **1.31 million steps** (`summary.totalStepsNeeded`) |
| Finish | day 184, if you walk 5 km every day |

Changing `dailyKm` rescales everything: 8 km/day → 1,472 real km, still 184 days.
Changing `stepLength` only changes how many steps make a km.

## What's shown where

- **Real km** (what your feet did, 10,000 steps ≈ 7 km): "You walked" on the Journey screen, and first in the Shortcut reply.
- **Middle-earth km** (real km × scale): "In Middle-earth", km to Mount Doom, next-stop distance, map position, journal km, arrival cards.
- Always label which one you show. Owners compare "km" with their phone's walking distance.
- **Steps** are always real steps. "≈ N steps" for a Middle-earth distance uses `stepsForMeKm()`.

## Frodo & Sam

`FRODO_TIMELINE` (in `content/route.js`) is a list of `[day, miles]` points from the
book's dates, interpolated linearly. `summary.frodo.aheadKm = frodoKm(day) − km`.
Frodo rests (Rivendell days 29–94, Lothlórien 117–147), so a steady walker gets
ahead of him there and he catches up later. That's intended and shows the real
rhythm of the story. Finishing on day 184 at a steady pace ties with him exactly.

## Day numbers

`day` = days since `settings.startDate` (or the first day with steps), counting the
start day as day 1. "Start a new journey" sets `startDate` to today. Older days stay
stored but no longer count.
