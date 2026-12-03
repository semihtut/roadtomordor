// Input validation for the steps API. Pure, so it is unit-tested.
import { isDateKey } from './journey.js';

const MAX_STEPS_PER_DAY = 200000;

/** Parses steps sent by iOS Shortcuts: 9432, "9432", "9 432", "9,432", "9432,5". */
/**
 * Step counts arrive as numbers or as text in any phone locale:
 * 9432, "9432", "9 432", "9,432" (en), "9.432" (tr/de), "9432,0", "9.432 adım", "9,432 steps".
 * A group of exactly three digits after a single separator kind is read as thousands.
 * Several values on separate lines are added up.
 */
export function parseSteps(value) {
  if (typeof value === 'number') return Math.round(value);
  if (typeof value !== 'string') return NaN;
  // A list (e.g. the Shortcut's "Health Samples" without "Calculate Statistics")
  // arrives one value per line: add them up.
  if (/[\r\n]/.test(value.trim())) {
    const parts = value.split(/[\r\n]+/).map((x) => x.trim()).filter(Boolean).map(parseSteps);
    return parts.length && parts.every(Number.isFinite) ? parts.reduce((a, b) => a + b, 0) : NaN;
  }
  let s = value.replace(/[^\d.,]/g, '');
  if (!/\d/.test(s)) return NaN;
  if (s.includes('.') && s.includes(',')) {
    const dec = s.lastIndexOf('.') > s.lastIndexOf(',') ? '.' : ',';
    s = s.split(dec === '.' ? ',' : '.').join('').replace(dec, '.');
  } else if (/^\d{1,3}([.,]\d{3})+$/.test(s)) {
    s = s.replace(/[.,]/g, '');
  } else {
    s = s.replace(',', '.');
  }
  return /^\d+(\.\d+)?$/.test(s) ? Math.round(parseFloat(s)) : NaN;
}

/**
 * Accepts { date, steps } or { days: [{ date, steps }, …] }.
 * `fallbackDate` is used when a single entry has no date.
 * Throws an Error with a readable message on bad input.
 */
export function validateDays(body, fallbackDate) {
  if (!body || typeof body !== 'object') throw new Error('Body must be JSON');
  const list = Array.isArray(body.days) ? body.days : [body];
  if (!list.length || list.length > 400) throw new Error('Send between 1 and 400 days');
  return list.map((item, i) => {
    const date = item?.date ?? (list.length === 1 ? fallbackDate : undefined);
    const steps = parseSteps(item?.steps);
    if (!isDateKey(date)) throw new Error(`Entry ${i + 1}: date must look like 2026-12-03`);
    if (!Number.isFinite(steps) || steps < 0 || steps > MAX_STEPS_PER_DAY) {
      const got = item?.steps == null || item.steps === '' ? 'nothing' : JSON.stringify(String(item.steps)).slice(0, 60);
      throw new Error(`Entry ${i + 1}: steps must be a number between 0 and ${MAX_STEPS_PER_DAY}, but the server received ${got}. In the Shortcut, the Health Samples variable must be at the very end of the address, after "steps=", and Find Health Samples needs the filter Start Date is Today.`);
    }
    return { date, steps };
  });
}

export function validateSettings(body) {
  const out = {};
  if ('startDate' in body) {
    if (body.startDate !== null && !isDateKey(body.startDate)) throw new Error('startDate must be YYYY-MM-DD or null');
    out.startDate = body.startDate;
  }
  if ('stepLength' in body) {
    const v = Number(body.stepLength);
    if (!(v >= 0.3 && v <= 1.5)) throw new Error('stepLength must be between 0.3 and 1.5 metres');
    out.stepLength = Math.round(v * 100) / 100;
  }
  if ('dailyKm' in body) {
    const v = Number(body.dailyKm);
    if (!(v >= 1 && v <= 30)) throw new Error('dailyKm must be between 1 and 30');
    out.dailyKm = Math.round(v * 10) / 10;
  }
  if ('showFrodo' in body) out.showFrodo = Boolean(body.showFrodo);
  return out;
}

export function validateName(name) {
  const n = String(name ?? '').trim().replace(/\s+/g, ' ');
  if (!n || n.length > 30) throw new Error('Name must be 1–30 characters');
  return n;
}
