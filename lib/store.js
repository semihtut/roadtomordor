// Server-side persistence. Several walkers (e.g. a couple), each with their own
// journey; everyone with the journey key can see everyone.
//
// Production: Upstash Redis (env UPSTASH_REDIS_REST_URL/TOKEN or Vercel's
// KV_REST_API_URL/TOKEN). Local dev: a JSON file in .data/. If neither works
// (e.g. Vercel without Redis), an in-memory store keeps the app usable and the
// API reports storage: "memory" so the Settings screen can warn about it.
//
// Data shape:
//   walkers:  [{ id: 'w1', name }]            the first walker is the default
//   per walker:
//     settings: { startDate, stepLength, dailyKm, showFrodo }
//     days:     { 'YYYY-MM-DD': { steps, source: 'shortcut' | 'manual', at: ISO } }
//
// Redis keys: rtm:walkers (JSON), rtm:w:<id>:days (hash), rtm:w:<id>:settings (JSON).
// Before walkers existed there was one journey in rtm:days / rtm:settings; it is
// copied to walker w1 the first time the walker list is read (old keys are kept).

import { Redis } from '@upstash/redis';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
const redis = url && token ? new Redis({ url, token }) : null;

const FILE = path.join(process.cwd(), '.data', 'journey.json');
const onVercel = Boolean(process.env.VERCEL);
let memory = {};

export const storageKind = () => (redis ? 'redis' : onVercel ? 'memory' : 'file');

const K = {
  walkers: 'rtm:walkers',
  days: (id) => `rtm:w:${id}:days`,
  settings: (id) => `rtm:w:${id}:settings`,
  legacyDays: 'rtm:days',
  legacySettings: 'rtm:settings',
};

const parse = (v) => (typeof v === 'string' ? JSON.parse(v) : v);

// ---------- local file / memory ----------
// File shape: { walkers: [...], journeys: { <id>: { settings, days } }, settings?, days? (legacy) }

async function readLocal() {
  if (onVercel) return memory;
  try {
    return JSON.parse(await readFile(FILE, 'utf8'));
  } catch {
    return {};
  }
}

async function writeLocal(data) {
  if (onVercel) return void (memory = data);
  await mkdir(path.dirname(FILE), { recursive: true });
  await writeFile(FILE, JSON.stringify(data, null, 2));
}

async function updateLocal(fn) {
  const data = await readLocal();
  data.journeys ||= {};
  fn(data);
  await writeLocal(data);
}

// ---------- walkers ----------

export async function listWalkers() {
  if (redis) {
    const walkers = parse(await redis.get(K.walkers));
    if (walkers?.length) return walkers;
    const first = [{ id: 'w1', name: '' }];
    const [days, settings] = await Promise.all([redis.hgetall(K.legacyDays), redis.get(K.legacySettings)]);
    if (days && Object.keys(days).length) {
      const raw = Object.fromEntries(Object.entries(days).map(([k, v]) => [k, typeof v === 'string' ? v : JSON.stringify(v)]));
      await redis.hset(K.days('w1'), raw);
    }
    if (settings) await redis.set(K.settings('w1'), typeof settings === 'string' ? settings : JSON.stringify(settings));
    await redis.set(K.walkers, JSON.stringify(first));
    return first;
  }
  const data = await readLocal();
  if (data.walkers?.length) return data.walkers;
  const first = [{ id: 'w1', name: '' }];
  await updateLocal((d) => {
    d.walkers = first;
    d.journeys.w1 = { settings: d.settings || {}, days: d.days || {} };
  });
  return first;
}

/** The walker with this id; with no id, the first walker. Null if the id is unknown. */
export async function findWalker(id) {
  const walkers = await listWalkers();
  if (!id) return walkers[0];
  return walkers.find((w) => w.id === id) || null;
}

export async function addWalker(name) {
  const walkers = await listWalkers();
  const n = Math.max(0, ...walkers.map((w) => Number(w.id.slice(1)) || 0)) + 1;
  const walker = { id: `w${n}`, name };
  const next = [...walkers, walker];
  if (redis) await redis.set(K.walkers, JSON.stringify(next));
  else await updateLocal((d) => { d.walkers = next; d.journeys[walker.id] = { settings: {}, days: {} }; });
  return walker;
}

export async function renameWalker(id, name) {
  const next = (await listWalkers()).map((w) => (w.id === id ? { ...w, name } : w));
  if (redis) await redis.set(K.walkers, JSON.stringify(next));
  else await updateLocal((d) => { d.walkers = next; });
  return next.find((w) => w.id === id);
}

// ---------- journeys ----------

export async function getJourney(id) {
  if (redis) {
    const [days, settings] = await Promise.all([redis.hgetall(K.days(id)), redis.get(K.settings(id))]);
    const out = {};
    for (const [date, v] of Object.entries(days || {})) out[date] = parse(v);
    return { settings: parse(settings) || {}, days: out };
  }
  const j = (await readLocal()).journeys?.[id];
  return { settings: j?.settings || {}, days: j?.days || {} };
}

/** Everything the app needs: every walker with their journey. */
export async function getAll() {
  const walkers = await listWalkers();
  const journeys = await Promise.all(walkers.map((w) => getJourney(w.id)));
  return { walkers: walkers.map((w, i) => ({ ...w, ...journeys[i] })) };
}

/** entries: [{ date, steps }]. Each day is replaced (the Shortcut sends daily totals). */
export async function saveDays(id, entries, source) {
  const at = new Date().toISOString();
  const values = Object.fromEntries(entries.map((e) => [e.date, { steps: e.steps, source, at }]));
  if (redis) {
    await redis.hset(K.days(id), Object.fromEntries(Object.entries(values).map(([k, v]) => [k, JSON.stringify(v)])));
    return;
  }
  await updateLocal((d) => {
    const j = (d.journeys[id] ||= { settings: {}, days: {} });
    j.days = { ...j.days, ...values };
  });
}

export async function deleteDay(id, date) {
  if (redis) return void (await redis.hdel(K.days(id), date));
  await updateLocal((d) => { delete d.journeys[id]?.days?.[date]; });
}

export async function saveSettings(id, patch) {
  const next = { ...(await getJourney(id)).settings, ...patch };
  if (redis) await redis.set(K.settings(id), JSON.stringify(next));
  else await updateLocal((d) => { (d.journeys[id] ||= { settings: {}, days: {} }).settings = next; });
  return next;
}

/** Erases one walker's steps and settings (the walker stays). */
export async function resetJourney(id) {
  if (redis) return void (await redis.del(K.days(id), K.settings(id)));
  await updateLocal((d) => { d.journeys[id] = { settings: {}, days: {} }; });
}

// ---------- last Shortcut call (for troubleshooting in Settings) ----------

export async function recordCall(call) {
  try {
    if (redis) await redis.set('rtm:lastcall', JSON.stringify(call));
    else await updateLocal((d) => { d.lastCall = call; });
  } catch {} // logging must never break saving steps
}

export async function lastCall() {
  if (redis) return parse(await redis.get('rtm:lastcall')) || null;
  return (await readLocal()).lastCall || null;
}
