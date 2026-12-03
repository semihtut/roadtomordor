# iOS Shortcut

Why a Shortcut: a PWA can't read Apple Health, and an installed PWA doesn't share storage
with Safari. So the phone pushes the step count to our server, and the app reads it from there.

## The Shortcut ("Road to Mordor")

1. **Find Health Samples**: Type is Steps, Start Date is Today. With an Apple Watch, add *Source is <iPhone>* to avoid double counting.
2. **Calculate Statistics**: Sum of Health Samples.
3. **Get Contents of URL**
   - URL: `https://<your-app>/api/steps` (add `?lang=ru` for Russian replies)
   - Method: POST
   - Header: `Authorization` = `Bearer <JOURNEY_KEY>`
   - Request Body: JSON, `steps` (Number) = Statistics
4. *(optional)* **Get Dictionary Value** `message` → **Show Notification**.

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
