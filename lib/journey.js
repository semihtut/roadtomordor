// Pure journey math. No React, no I/O — runs the same in the browser, on the
// server and in `node --test`. Every screen derives its numbers from here.

import { WAYPOINTS, FRODO_TIMELINE, MILE_KM, TOTAL_KM } from '../content/route.js';

export const DEFAULT_SETTINGS = {
  startDate: null, // 'YYYY-MM-DD'; null = first day with steps
  stepLength: 0.7, // metres per step
  dailyKm: 5, // real km a day that keeps pace with Frodo (see scaleFor)
  showFrodo: true,
};

// ---------- scale: real km → Middle-earth km ----------
// The real road is ≈ 2,863 km (573 days at 5 km/day). Frodo and Sam took 184
// days, so we shrink the road: walking `dailyKm` real km every day brings you to
// Mount Doom on day 184, side by side with them. At 5 km/day the real walk is
// 920 km and 1 real km = 3.11 Middle-earth km. Every distance on screen is in
// Middle-earth km; steps are always real steps.
export const FRODO_DAYS = FRODO_TIMELINE[FRODO_TIMELINE.length - 1][0];
export const scaleFor = (settings = DEFAULT_SETTINGS) =>
  TOTAL_KM / ((settings.dailyKm || DEFAULT_SETTINGS.dailyKm) * FRODO_DAYS);
/** Real steps needed to cover `meKm` Middle-earth km. */
export const stepsForMeKm = (meKm, settings = DEFAULT_SETTINGS) =>
  kmToSteps(meKm / scaleFor(settings), settings.stepLength);

export const wpKm = (w) => w.mi * MILE_KM;
export const stepsToKm = (steps, stepLength = DEFAULT_SETTINGS.stepLength) =>
  (steps * stepLength) / 1000;
export const kmToSteps = (km, stepLength = DEFAULT_SETTINGS.stepLength) =>
  Math.round((km * 1000) / stepLength);

// ---------- dates (always local calendar days, 'YYYY-MM-DD') ----------

export function todayKey(d = new Date()) {
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

const toUTC = (key) => {
  const [y, m, d] = key.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
};

export function addDays(key, n) {
  const d = new Date(toUTC(key) + n * 86400000);
  return d.toISOString().slice(0, 10);
}

/** Day 1 is the start date itself. */
export function dayNumber(startDate, today) {
  return Math.max(1, Math.round((toUTC(today) - toUTC(startDate)) / 86400000) + 1);
}

export const isDateKey = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(toUTC(s));

// ---------- route geometry (Catmull-Rom spline through the waypoints) ----------

/** Cubic Bézier segments [p0, c1, c2, p1] between consecutive points. */
export function segments(points = WAYPOINTS) {
  const segs = [];
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] || points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] || p2;
    segs.push([
      { x: p1.x, y: p1.y },
      { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 },
      { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 },
      { x: p2.x, y: p2.y },
    ]);
  }
  return segs;
}

const lerp = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });

/** Splits a cubic segment at t (de Casteljau). Returns [left, right]. */
export function splitSegment([a, b, c, d], t) {
  const ab = lerp(a, b, t), bc = lerp(b, c, t), cd = lerp(c, d, t);
  const abc = lerp(ab, bc, t), bcd = lerp(bc, cd, t);
  const p = lerp(abc, bcd, t);
  return [[a, ab, abc, p], [p, bcd, cd, d]];
}

export const pointOnSegment = (seg, t) => splitSegment(seg, t)[0][3];

const r = (n) => Math.round(n * 10) / 10;
const segPath = ([, c1, c2, p]) => ` C${r(c1.x)},${r(c1.y)} ${r(c2.x)},${r(c2.y)} ${r(p.x)},${r(p.y)}`;

/** SVG path for the whole road. */
export function routePath(points = WAYPOINTS) {
  const segs = segments(points);
  return `M${points[0].x},${points[0].y}` + segs.map(segPath).join('');
}

// ---------- where am I? ----------

/**
 * Locates a distance on the road.
 * index = last waypoint passed, t = fraction of the way to the next one.
 */
export function locate(km, points = WAYPOINTS) {
  const total = wpKm(points[points.length - 1]);
  const k = Math.min(Math.max(km, 0), total);
  let index = 0;
  while (index < points.length - 1 && wpKm(points[index + 1]) <= k) index++;
  const done = index === points.length - 1;
  const current = points[index];
  const next = done ? null : points[index + 1];
  const t = done ? 1 : (k - wpKm(current)) / (wpKm(next) - wpKm(current));
  const segs = segments(points);
  const point = done ? { x: current.x, y: current.y } : pointOnSegment(segs[index], t);
  return {
    km: k,
    index,
    current,
    next,
    t,
    done,
    point,
    kmToNext: done ? 0 : wpKm(next) - k,
    kmLeft: total - k,
    progress: k / total,
  };
}

/** SVG path of the part already walked. */
export function walkedPath(km, points = WAYPOINTS) {
  const loc = locate(km, points);
  const segs = segments(points);
  let d = `M${points[0].x},${points[0].y}`;
  for (let i = 0; i < loc.index; i++) d += segPath(segs[i]);
  if (!loc.done && loc.t > 0) d += segPath(splitSegment(segs[loc.index], loc.t)[0]);
  return d;
}

/** Next major waypoint ahead (for "next stop"). */
export function nextMajor(loc, points = WAYPOINTS) {
  for (let i = loc.index + 1; i < points.length; i++) if (points[i].major) return points[i];
  return null;
}

// ---------- Frodo & Sam ----------

export function frodoMiles(day) {
  const tl = FRODO_TIMELINE;
  if (day <= tl[0][0]) return tl[0][1];
  for (let i = 1; i < tl.length; i++) {
    const [d1, m1] = tl[i];
    const [d0, m0] = tl[i - 1];
    if (day <= d1) return d1 === d0 ? m1 : m0 + ((m1 - m0) * (day - d0)) / (d1 - d0);
  }
  return tl[tl.length - 1][1];
}

export const frodoKm = (day) => frodoMiles(day) * MILE_KM;

/** Frodo is resting (not moving) on this day? */
export function frodoResting(day) {
  return frodoMiles(day) === frodoMiles(day + 1) && day < FRODO_TIMELINE[FRODO_TIMELINE.length - 1][0];
}

// ---------- the whole picture ----------

/**
 * journey = { settings, days: { 'YYYY-MM-DD': { steps, source, at } } }
 */
export function summarize(journey, today = todayKey()) {
  const settings = { ...DEFAULT_SETTINGS, ...(journey?.settings || {}) };
  const allDates = Object.keys(journey?.days || {}).filter(isDateKey).sort();
  const startDate = settings.startDate || allDates[0] || today;
  const dates = allDates.filter((d) => d >= startDate);

  const scale = scaleFor(settings);
  let cumSteps = 0;
  let finishedOn = null;
  const history = dates.map((date) => {
    const entry = journey.days[date];
    cumSteps += entry.steps;
    const km = stepsToKm(cumSteps, settings.stepLength) * scale;
    if (!finishedOn && km >= TOTAL_KM) finishedOn = date;
    return { date, ...entry, cumSteps, km, index: locate(km).index };
  });

  const totalSteps = cumSteps;
  const realKm = stepsToKm(totalSteps, settings.stepLength);
  const km = realKm * scale;
  const loc = locate(km);
  const day = dayNumber(startDate, finishedOn || today);
  const fKm = frodoKm(day);

  const week = [];
  for (let i = 6; i >= 0; i--) {
    const date = addDays(today, -i);
    week.push({ date, steps: journey?.days?.[date]?.steps || 0 });
  }

  const lastSync = Object.values(journey?.days || {})
    .filter((e) => e.source === 'shortcut' && e.at)
    .map((e) => e.at)
    .sort()
    .pop() || null;

  return {
    settings: { ...settings, startDate },
    today,
    day,
    totalSteps,
    km,
    loc,
    todaySteps: journey?.days?.[today]?.steps || 0,
    nextStop: nextMajor(loc),
    finishedOn,
    frodo: { km: fKm, loc: locate(fKm), aheadKm: fKm - km, resting: frodoResting(day) },
    history: history.reverse(),
    week,
    weekSteps: week.reduce((s, d) => s + d.steps, 0),
    lastSync,
    realKm,
    scale,
    dailyGoal: kmToSteps(settings.dailyKm, settings.stepLength),
    totalKm: TOTAL_KM,
    totalRealKm: TOTAL_KM / scale,
    totalStepsNeeded: kmToSteps(TOTAL_KM / scale, settings.stepLength),
  };
}

/** First day of Frodo's journey on which he had reached `mi` miles. */
export function frodoDayAt(mi) {
  for (const [day, m] of FRODO_TIMELINE) if (m >= mi) return Math.ceil(day);
  return FRODO_TIMELINE[FRODO_TIMELINE.length - 1][0];
}
