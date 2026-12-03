# iOS Shortcut

Why a Shortcut: a PWA can't read Apple Health, and an installed PWA doesn't share storage
with Safari. So the phone pushes the step count to our server, and the app reads it from there.

## The Shortcut ("Road to Mordor"), 4 actions

The in-app guide (`/guide`) shows the owner's address with the key filled in.

1. **Find Health Samples** where **All** (not Any) of: Type is Steps, **Start Date is Today**, and no other filters (without it, all-time samples are sent and fail the 200,000/day limit). With an Apple Watch, add the filter *Source is <iPhone>* to avoid double counting.
2. **Get Contents of URL**, Method GET (the default) or POST, no headers, no body:
   `https://<app>/api/steps?key=<JOURNEY_KEY>&format=text&steps=<Health Samples>`
   (add `&lang=ru` for Russian; every walker except the first adds `&walker=<id>`, and the in-app guide includes it).
   A list variable becomes one value per line in the URL; `parseSteps` adds the lines up, so no "Calculate Statistics" action is needed (a summed Statistics variable also works).
3. **Show Notification** with *Contents of URL*. `format=text` makes the reply a single sentence.

Settings → iPhone Shortcut shows the last call the server received (time, walker, result or error, raw `steps=` value).

Action names differ by phone language and iOS version. Search by meaning if a name doesn't match.
The step number may arrive formatted for the phone's locale ("9 432", "9.432", "9,432 steps"); `parseSteps` handles these.

Advanced alternative: JSON body `{ "steps": … }` with header `Authorization: Bearer <JOURNEY_KEY>`.

## Automations

Personal Automation → Time of Day → 21:30 daily → Run Immediately. A second one at 23:50
catches late steps. Resending is safe: each day's value is replaced.

## Contract

```json
POST /api/steps
{ "steps": 9432 }                                   // today in JOURNEY_TZ
{ "date": "2026-12-01", "steps": 8000 }            // a specific day
{ "days": [{ "date": "2026-12-01", "steps": 8000 }, …] }   // up to 400 days
```

`steps` may be a number or text ("9 432", "9,432"). Reply:
`{ ok, saved, totalSteps, km, kmLeft, place, message }`.

The in-app guide (`app/guide/page.js`) says the same in both languages. Keep them in sync.
