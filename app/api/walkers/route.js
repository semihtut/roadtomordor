// POST  /api/walkers { name }      → adds a walker (e.g. your spouse) → { ok, walker }
// PATCH /api/walkers { id, name }  → renames a walker
import { addWalker, renameWalker, findWalker } from '../../../lib/store.js';
import { authorized, unauthorized, json, readBody, unknownWalker } from '../../../lib/api.js';
import { validateName } from '../../../lib/validate.js';

export async function POST(request) {
  if (!authorized(request)) return unauthorized();
  try {
    return json({ ok: true, walker: await addWalker(validateName((await readBody(request)).name)) });
  } catch (e) {
    return json({ error: e.message }, 400);
  }
}

export async function PATCH(request) {
  if (!authorized(request)) return unauthorized();
  const body = await readBody(request);
  if (!body.id || !(await findWalker(String(body.id)))) return unknownWalker();
  try {
    return json({ ok: true, walker: await renameWalker(String(body.id), validateName(body.name)) });
  } catch (e) {
    return json({ error: e.message }, 400);
  }
}
