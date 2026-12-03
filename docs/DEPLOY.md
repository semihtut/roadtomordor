# Deploy (Vercel + Upstash Redis)

1. Import the GitHub repo in Vercel (framework: Next.js, defaults are fine).
2. Storage → add **Upstash Redis** (Marketplace) to the project. This sets `KV_REST_API_URL` / `KV_REST_API_TOKEN` (or `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`; both work).
3. Environment variables:
   - `JOURNEY_KEY`: a long random secret (e.g. `openssl rand -hex 24`). Protects the API.
   - `JOURNEY_TZ`: your time zone, e.g. `Europe/Helsinki`. Used for "today" when the Shortcut sends no date.
4. Deploy. Open `https://<app>/?key=<JOURNEY_KEY>` once in Safari, then Share → **Add to Home Screen**.
   Open the installed app and enter the key once more in Settings (the installed app has its own storage).
5. Set up the Shortcut (Settings → "How to set up the Shortcut").

Without Redis on Vercel the app still runs, but data lives in memory and is lost on
restart. Settings shows a warning (`storage: "memory"`).

Local: `npm run dev`. With no env vars, data goes to `.data/journey.json` and no key is needed.
