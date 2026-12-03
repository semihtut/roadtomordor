// Server-side persistence for the single journey.
//
// Production: Upstash Redis (env UPSTASH_REDIS_REST_URL/TOKEN or Vercel's
// KV_REST_API_URL/TOKEN). Local dev: a JSON file in .data/. If neither works
// (e.g. Vercel without Redis), an in-memory store keeps the app usable and the
// API reports storage: "memory" so the Settings screen can warn about it.
//
// Data shape:
//   settings: { startDate, stepLength, dailyGoal, showFrodo }
//   days:     { 'YYYY-MM-DD': { steps, source: 'shortcut' | 'manual', at: ISO } }

import { Redis } from '@upstash/redis';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const KEY_DAYS = 'rtm:days';
const KEY_SETTINGS = 'rtm:settings';

const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
const redis = url && token ? new Redis({ url, token }) : null;

const FILE = path.join(process.cwd(), '.data', 'journey.json');
const memory = { settings: {}, days: {} };
const onVercel = Boolean(process.env.VERCEL);

export const storageKind = () => (redis ? 'redis' : onVercel ? 'memory' : 'file');

async function readLocal() {
  if (onVercel) return memory;
  try {
    return JSON.parse(await readFile(FILE, 'utf8'));
  } catch {
    return { settings: {}, days: {} };
  }
}

async function writeLocal(data) {
  if (onVercel) return Object.assign(memory, data);
  await mkdir(path.dirname(FILE), { recursive: true });
  await writeFile(FILE, JSON.stringify(data, null, 2));
}

const parse = (v) => (typeof v === 'string' ? JSON.parse(v) : v);

export async function getJourney() {
  if (redis) {
    const [days, settings] = await Promise.all([redis.hgetall(KEY_DAYS), redis.get(KEY_SETTINGS)]);
    const out = {};
    for (const [date, v] of Object.entries(days || {})) out[date] = parse(v);
    return { settings: parse(settings) || {}, days: out };
  }
  return readLocal();
}

/** entries: [{ date, steps }]. Each day is replaced (the Shortcut sends daily totals). */
export async function saveDays(entries, source) {
  const at = new Date().toISOString();
  const values = Object.fromEntries(entries.map((e) => [e.date, { steps: e.steps, source, at }]));
  if (redis) {
    await redis.hset(KEY_DAYS, Object.fromEntries(Object.entries(values).map(([k, v]) => [k, JSON.stringify(v)])));
    return;
  }
  const data = await readLocal();
  data.days = { ...data.days, ...values };
  await writeLocal(data);
}

export async function deleteDay(date) {
  if (redis) return void (await redis.hdel(KEY_DAYS, date));
  const data = await readLocal();
  delete data.days[date];
  await writeLocal(data);
}

export async function saveSettings(patch) {
  const current = (await getJourney()).settings || {};
  const next = { ...current, ...patch };
  if (redis) await redis.set(KEY_SETTINGS, JSON.stringify(next));
  else {
    const data = await readLocal();
    data.settings = next;
    await writeLocal(data);
  }
  return next;
}

export async function resetJourney() {
  if (redis) return void (await redis.del(KEY_DAYS, KEY_SETTINGS));
  await writeLocal({ settings: {}, days: {} });
}
