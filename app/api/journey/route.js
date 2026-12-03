// GET    /api/journey → { settings, days, storage, keyRequired }
// DELETE /api/journey → wipes all steps and settings (body: { confirm: "RESET" })
import { getJourney, resetJourney, storageKind } from '../../../lib/store.js';
import { authorized, unauthorized, json, keyRequired, readBody } from '../../../lib/api.js';

export async function GET(request) {
  if (!authorized(request)) return unauthorized();
  const journey = await getJourney();
  return json({ ...journey, storage: storageKind(), keyRequired: keyRequired() });
}

export async function DELETE(request) {
  if (!authorized(request)) return unauthorized();
  const body = await readBody(request);
  if (body.confirm !== 'RESET') return json({ error: 'Send { "confirm": "RESET" } to wipe the journey' }, 400);
  await resetJourney();
  return json({ ok: true });
}
