// GET    /api/journey → { walkers: [{ id, name, settings, days }], lastCall, storage, keyRequired }
// DELETE /api/journey?walker=w2 → erases that walker's steps and settings (body: { confirm: "RESET" })
import { getAll, lastCall, resetJourney, storageKind } from '../../../lib/store.js';
import { authorized, unauthorized, json, keyRequired, keyCookie, readBody, walkerOf, unknownWalker } from '../../../lib/api.js';

export async function GET(request) {
  if (!authorized(request)) return unauthorized();
  const res = json({
    ...(await getAll()),
    lastCall: await lastCall(),
    storage: storageKind(),
    keyRequired: keyRequired(),
    // The caller already proved it knows the key (header or cookie). Giving it back lets
    // an app that was connected by cookie alone build the Shortcut address.
    journeyKey: keyRequired() ? process.env.JOURNEY_KEY : null,
  });
  if (keyRequired()) res.headers.append('set-cookie', keyCookie(request));
  return res;
}

export async function DELETE(request) {
  if (!authorized(request)) return unauthorized();
  const body = await readBody(request);
  if (body.confirm !== 'RESET') return json({ error: 'Send { "confirm": "RESET" } to wipe the journey' }, 400);
  const walker = await walkerOf(request, body);
  if (!walker) return unknownWalker();
  await resetJourney(walker.id);
  return json({ ok: true });
}
