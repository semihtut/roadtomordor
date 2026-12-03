// PATCH /api/settings — { startDate?, stepLength?, dailyKm?, showFrodo? }
import { saveSettings } from '../../../lib/store.js';
import { authorized, unauthorized, json, readBody } from '../../../lib/api.js';
import { validateSettings } from '../../../lib/validate.js';

export async function PATCH(request) {
  if (!authorized(request)) return unauthorized();
  try {
    const patch = validateSettings(await readBody(request));
    return json({ ok: true, settings: await saveSettings(patch) });
  } catch (e) {
    return json({ error: e.message }, 400);
  }
}
