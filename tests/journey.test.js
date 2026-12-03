import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  stepsToKm, kmToSteps, scaleFor, locate, summarize, frodoMiles, dayNumber, addDays, walkedPath, routePath, segments,
} from '../lib/journey.js';
import { WAYPOINTS, FRODO_TIMELINE, TOTAL_KM, MAP } from '../content/route.js';
import { validateDays, parseSteps } from '../lib/validate.js';

test('route data is consistent', () => {
  const ids = new Set();
  WAYPOINTS.forEach((w, i) => {
    assert.ok(!ids.has(w.id), `duplicate id ${w.id}`);
    ids.add(w.id);
    if (i) assert.ok(w.mi > WAYPOINTS[i - 1].mi, `${w.id} must be further than the previous waypoint`);
    assert.ok(w.x >= 0 && w.x <= MAP.width && w.y >= 0 && w.y <= MAP.height, `${w.id} is off the map`);
    for (const lang of ['en', 'ru']) {
      assert.ok(w.name[lang], `${w.id} name.${lang}`);
      assert.ok(w.text[lang], `${w.id} text.${lang}`);
    }
  });
  assert.equal(WAYPOINTS[0].mi, 0);
  assert.ok(Math.abs(TOTAL_KM - 2863) < 2, `total ≈ 2,863 km, got ${TOTAL_KM}`);
});

test('Frodo timeline is monotonic and ends at Mount Doom on day 184', () => {
  for (let i = 1; i < FRODO_TIMELINE.length; i++) {
    assert.ok(FRODO_TIMELINE[i][0] >= FRODO_TIMELINE[i - 1][0]);
    assert.ok(FRODO_TIMELINE[i][1] >= FRODO_TIMELINE[i - 1][1]);
  }
  assert.equal(frodoMiles(184), 1779);
  assert.equal(frodoMiles(300), 1779);
  assert.equal(frodoMiles(50), 458); // resting in Rivendell
});

test('steps → km', () => {
  assert.equal(stepsToKm(10000, 0.7), 7);
});

test('locate finds the right stretch', () => {
  const start = locate(0);
  assert.equal(start.current.id, 'bag-end');
  assert.equal(start.next.id, 'woody-end');

  const rivendellKm = 458 * 1.609344;
  const r = locate(rivendellKm + 1);
  assert.equal(r.current.id, 'rivendell');
  assert.equal(r.next.id, 'hollin');

  const end = locate(99999);
  assert.ok(end.done);
  assert.equal(end.current.id, 'mount-doom');
  assert.equal(end.progress, 1);
});

test('the marker lies on the drawn road', () => {
  const segs = segments();
  assert.equal(segs.length, WAYPOINTS.length - 1);
  const mid = locate((WAYPOINTS[3].mi + WAYPOINTS[4].mi) / 2 * 1.609344);
  assert.ok(mid.point.x > 0 && mid.point.y > 0);
  assert.match(routePath(), /^M130,230 C/);
  assert.match(walkedPath(100), /^M130,230/);
});

test('dates', () => {
  assert.equal(dayNumber('2026-12-01', '2026-12-01'), 1);
  assert.equal(dayNumber('2026-12-01', '2026-12-03'), 3);
  assert.equal(addDays('2026-02-28', 1), '2026-03-01');
});

test('summarize a small journey', () => {
  const s = summarize({
    settings: { stepLength: 0.7, dailyKm: 5 },
    days: {
      '2026-12-01': { steps: 10000, source: 'shortcut', at: '2026-12-01T18:00:00Z' },
      '2026-12-02': { steps: 20000, source: 'manual' },
    },
  }, '2026-12-03');
  assert.equal(s.totalSteps, 30000);
  assert.equal(s.realKm, 21);
  assert.ok(Math.abs(s.km - 21 * s.scale) < 1e-9);
  assert.equal(s.day, 3);
  assert.equal(s.settings.startDate, '2026-12-01');
  assert.equal(s.loc.current.id, 'woody-end'); // 21 real km × 3.11 ≈ 65 km: past Woody End (29 km), before the Ferry (68 km)
  assert.equal(s.history[0].date, '2026-12-02');
  assert.equal(s.week.length, 7);
  assert.equal(s.lastSync, '2026-12-01T18:00:00Z');
  assert.ok(s.frodo.aheadKm > 0);
});

test('5 km a day keeps you beside Frodo and finishes on day 184', () => {
  const settings = { stepLength: 0.7, dailyKm: 5 };
  assert.ok(Math.abs(scaleFor(settings) - TOTAL_KM / 920) < 1e-9);
  const days = {};
  const perDay = kmToSteps(5, 0.7);
  for (let i = 0; i < 184; i++) days[addDays('2026-01-01', i)] = { steps: perDay };
  const s = summarize({ settings, days }, addDays('2026-01-01', 183));
  assert.ok(s.loc.done);
  assert.equal(s.day, 184);
  assert.equal(s.dailyGoal, perDay);
  assert.ok(Math.abs(s.totalStepsNeeded - 184 * perDay) < 200);
});

test('summarize detects the finish', () => {
  const s = summarize({ settings: { stepLength: 1 }, days: { '2026-01-01': { steps: 3_000_000 } } }, '2026-05-01');
  assert.ok(s.loc.done);
  assert.equal(s.finishedOn, '2026-01-01');
  assert.equal(s.day, 1);
});

test('parseSteps reads numbers in any phone locale', () => {
  for (const [input, want] of [
    [9432, 9432], ['9432', 9432], ['9 432', 9432], ['9,432', 9432], ['9.432', 9432],
    ['9432,0', 9432], ['9432.4', 9432], ['9.432,0', 9432], ['9,432.0', 9432],
    ['9.432 adım', 9432], ['9,432 steps', 9432], ['12.345.678', 12345678], ['150', 150], ['1,5', 2],
  ]) assert.equal(parseSteps(input), want, `parseSteps(${JSON.stringify(input)})`);
  assert.equal(parseSteps('120\n3 400\n55'), 3575, 'list of samples, one per line');
  assert.equal(parseSteps('1.234 adım\r\n766 adım\n'), 2000);
  assert.ok(Number.isNaN(parseSteps('abc')));
});

test('validateDays accepts the Shortcut payloads', () => {
  assert.deepEqual(validateDays({ date: '2026-12-03', steps: '9432' }), [{ date: '2026-12-03', steps: 9432 }]);
  assert.deepEqual(validateDays({ days: [{ date: '2026-12-01', steps: 5 }] }), [{ date: '2026-12-01', steps: 5 }]);
  assert.deepEqual(validateDays({ date: '2026-12-03', steps: '9 432,0' }), [{ date: '2026-12-03', steps: 9432 }]);
  assert.throws(() => validateDays({ date: 'yesterday', steps: 5 }));
  assert.throws(() => validateDays({ date: '2026-12-03', steps: -1 }));
  assert.throws(() => validateDays({}));
});
