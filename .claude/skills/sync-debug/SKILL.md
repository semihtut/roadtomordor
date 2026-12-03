---
name: sync-debug
description: Debug the iPhone Shortcut → /api/steps sync - reproduce the Shortcut's request with curl, read the stored journey, check the key and time zone. Use when steps don't show up or show up wrong.
---

# Debug the sync

Local: `npm run build && npx next start -p 3100`. (Back up `.data/journey.json` first if it holds real data.)

```bash
BASE=http://localhost:3100   # or the deployed URL
KEY=...                      # JOURNEY_KEY. Never paste it into files or commits.

# What the Shortcut sends (JSON body)
curl -s -X POST "$BASE/api/steps" -H "Authorization: Bearer $KEY" -H 'content-type: application/json' -d '{"steps": 8123}'
# Text bodies also work (some Shortcut setups send form data)
curl -s -X POST "$BASE/api/steps" -H "Authorization: Bearer $KEY" -d 'steps=8 123'
# A specific day / several days
curl -s -X POST "$BASE/api/steps" -H "Authorization: Bearer $KEY" -H 'content-type: application/json' -d '{"days":[{"date":"2026-12-01","steps":7000}]}'
# What's stored
curl -s "$BASE/api/journey" -H "Authorization: Bearer $KEY"
# Remove a test day
curl -s -X DELETE "$BASE/api/steps?date=2026-12-01" -H "Authorization: Bearer $KEY"
```

Common causes:
- **401**: the key in the Shortcut header isn't `Bearer <JOURNEY_KEY>` exactly (watch for spaces/new lines).
- **Steps on the wrong day**: no `date` sent, and `JOURNEY_TZ` isn't set to the owner's zone.
- **Double counting**: Health samples from iPhone + Apple Watch summed. Filter Source in the Shortcut.
- **Data gone after a while**: `storage: "memory"` in `/api/journey`, meaning Redis isn't connected (`docs/DEPLOY.md`).
- **App shows old numbers**: it's offline and showing the cached journey; pull to reopen or check the network.
