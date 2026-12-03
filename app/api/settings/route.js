// PATCH /api/settings?walker=w2 — { startDate?, stepLength?, dailyKm?, showFrodo? }
import { saveSettings } from '../../../lib/store.js';
import { authorized, unauthorized, json, readBody, walkerOf, unknownWalker } from '../../../lib/api.js';
import { validateSettings } from '../../../lib/validate.js';

export async function PATCH(request) {
  if (!authorized(request)) return unauthorized();
  const body = await readBody(request);
  const walker = await walkerOf(request, body);
  if (!walker) return unknownWalker();
  try {
    return json({ ok: true, settings: await saveSettings(walker.id, validateSettings(body)) });
  } catch (e) {
    return json({ error: e.message }, 400);
  }
}
