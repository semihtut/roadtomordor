import { test } from 'node:test';
import assert from 'node:assert/strict';
import { STRINGS, translate, shortcutMessage } from '../lib/i18n.js';
import { summarize } from '../lib/journey.js';

test('English and Russian have the same keys and placeholders', () => {
  const en = Object.keys(STRINGS.en).sort();
  assert.deepEqual(Object.keys(STRINGS.ru).sort(), en);
  const ph = (s) => (s.match(/\{\w+\}/g) || []).sort().join();
  for (const k of en) assert.equal(ph(STRINGS.ru[k]), ph(STRINGS.en[k]), `placeholders differ for ${k}`);
});

test('translate fills placeholders', () => {
  assert.equal(translate('en', 'dayOfQuest', { day: 3 }), 'Day 3 of your quest');
  assert.equal(translate('ru', 'dayOfQuest', { day: 3 }), 'День 3 вашего похода');
});

test('shortcut message', () => {
  const s = summarize({ settings: {}, days: { '2026-12-01': { steps: 7143 } } }, '2026-12-01');
  assert.match(shortcutMessage('en', [{ date: '2026-12-01', steps: 7143 }], s), /^Saved 7,143 steps\. You have walked 5 km — that is 15\.6 km in Middle-earth\./);
  assert.match(shortcutMessage('ru', [{ date: '2026-12-01', steps: 7143 }], s), /^Сохранено: 7\s143 шагов/);
});
