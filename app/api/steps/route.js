// POST /api/steps — called by the iPhone Shortcut (and by "Add steps by hand").
//
// Body: { "date": "2026-12-03", "steps": 9432 }            one day (date optional → today in JOURNEY_TZ)
//    or { "days": [{ "date": "…", "steps": … }, …] }        several days at once
// Each day's value REPLACES the stored one, so sending the daily total again is safe.
// Optional: "source": "manual" (default "shortcut"); ?lang=ru for a Russian reply message.
//
// DELETE /api/steps?date=YYYY-MM-DD — removes one day.
import { getJourney, saveDays, deleteDay } from '../../../lib/store.js';
import { authorized, unauthorized, json, readBody, serverToday } from '../../../lib/api.js';
import { validateDays } from '../../../lib/validate.js';
import { summarize, isDateKey } from '../../../lib/journey.js';
import { shortcutMessage } from '../../../lib/i18n.js';

export async function POST(request) {
  if (!authorized(request)) return unauthorized();
  const body = await readBody(request);
  const today = serverToday();
  let entries;
  try {
    entries = validateDays(body, today);
  } catch (e) {
    return json({ error: e.message }, 400);
  }
  const source = body.source === 'manual' ? 'manual' : 'shortcut';
  await saveDays(entries, source);

  const s = summarize(await getJourney(), today);
  const lang = new URL(request.url).searchParams.get('lang') === 'ru' ? 'ru' : 'en';
  return json({
    ok: true,
    saved: entries.length,
    totalSteps: s.totalSteps,
    km: Math.round(s.km * 10) / 10,
    kmLeft: Math.round(s.loc.kmLeft * 10) / 10,
    place: s.loc.current.name[lang],
    message: shortcutMessage(lang, entries, s),
  });
}

export async function DELETE(request) {
  if (!authorized(request)) return unauthorized();
  const date = new URL(request.url).searchParams.get('date');
  if (!isDateKey(date)) return json({ error: 'date must be YYYY-MM-DD' }, 400);
  await deleteDay(date);
  return json({ ok: true });
}
