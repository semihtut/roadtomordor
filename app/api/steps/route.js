// POST /api/steps — called by the iPhone Shortcut (and by "Add steps by hand").
//
// Simplest (what the in-app guide teaches): GET or POST /api/steps?key=<KEY>&format=text&steps=9432
// (format=text → the reply is just the sentence for a notification)
// Body: { "date": "2026-12-03", "steps": 9432 }            one day (date optional → today in JOURNEY_TZ)
//    or { "days": [{ "date": "…", "steps": … }, …] }        several days at once
// Each day's value REPLACES the stored one, so sending the daily total again is safe.
// Optional: "source": "manual" (default "shortcut"); ?lang=ru for a Russian reply message.
//
// Each walker has their own journey: add &walker=w2 (no walker → the first walker).
// DELETE /api/steps?date=YYYY-MM-DD[&walker=w2] — removes one day.
import { getJourney, saveDays, deleteDay } from '../../../lib/store.js';
import { authorized, unauthorized, json, readBody, serverToday, walkerOf, unknownWalker } from '../../../lib/api.js';
import { validateDays } from '../../../lib/validate.js';
import { summarize, isDateKey } from '../../../lib/journey.js';
import { shortcutMessage } from '../../../lib/i18n.js';

export async function POST(request) {
  if (!authorized(request)) return unauthorized();
  // Values in the address (?steps=8123&date=…) work too: the simplest Shortcut needs no body.
  const query = Object.fromEntries(new URL(request.url).searchParams);
  const body = { ...pick(query, ['steps', 'date', 'source']), ...(await readBody(request)) };
  const walker = await walkerOf(request, body);
  if (!walker) return unknownWalker();
  const today = serverToday();
  let entries;
  try {
    entries = validateDays(body, today);
  } catch (e) {
    return json({ error: e.message }, 400);
  }
  const source = body.source === 'manual' ? 'manual' : 'shortcut';
  await saveDays(walker.id, entries, source);

  const s = summarize(await getJourney(walker.id), today);
  const lang = new URL(request.url).searchParams.get('lang') === 'ru' ? 'ru' : 'en';
  const message = shortcutMessage(lang, entries, s);
  // ?format=text → just the sentence, so the Shortcut can show it as a notification as-is.
  if (query.format === 'text') return new Response(message, { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
  return json({
    ok: true,
    saved: entries.length,
    totalSteps: s.totalSteps,
    km: Math.round(s.km * 10) / 10,
    kmLeft: Math.round(s.loc.kmLeft * 10) / 10,
    place: s.loc.current.name[lang],
    message,
  });
}

// Shortcuts sends GET unless "Method" is changed, so GET with ?steps= works exactly like POST.
export const GET = POST;

export async function DELETE(request) {
  if (!authorized(request)) return unauthorized();
  const date = new URL(request.url).searchParams.get('date');
  if (!isDateKey(date)) return json({ error: 'date must be YYYY-MM-DD' }, 400);
  const walker = await walkerOf(request);
  if (!walker) return unknownWalker();
  await deleteDay(walker.id, date);
  return json({ ok: true });
}

const pick = (o, keys) => Object.fromEntries(keys.filter((k) => o[k] != null && o[k] !== '').map((k) => [k, o[k]]));
