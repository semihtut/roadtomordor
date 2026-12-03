// Phone screenshots of every screen with a sample journey, for reviews and the
// `check-screens` skill. Starts `next start` on port 3100 with its own data file.
//
// Usage: npm run build && npm run screens [-- --lang ru]   → .data/screens/*.png
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { mkdir, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { addDays, todayKey, kmToSteps } from '../lib/journey.js';

const root = path.resolve(import.meta.dirname, '..');
const out = path.join(root, '.data', 'screens');
const dataFile = path.join(root, '.data', 'journey.json');
const langArg = process.argv.indexOf('--lang');
const lang = langArg > -1 ? process.argv[langArg + 1] : 'en';
const PORT = 3100;
const base = `http://localhost:${PORT}`;

// ~2 months of walking around 5 km/day, with some lazy and some long days.
function sampleJourney() {
  const today = todayKey();
  const days = {};
  const n = 58;
  for (let i = n - 1; i >= 0; i--) {
    const date = addDays(today, -i);
    const wave = Math.sin(i * 1.7) * 2600 + (i % 6 === 0 ? -3500 : 0) + (i % 9 === 0 ? 4000 : 0);
    days[date] = { steps: Math.max(1500, Math.round(7400 + wave)), source: i % 11 === 4 ? 'manual' : 'shortcut', at: `${date}T21:30:00.000Z` };
  }
  days[today].steps = 6120;
  // A second walker (e.g. a spouse) who started a bit later.
  const days2 = {};
  for (let i = 40; i >= 0; i--) days2[addDays(today, -i)] = { steps: 9800 + Math.round(Math.cos(i) * 2200), source: 'shortcut', at: new Date().toISOString() };
  return {
    walkers: [{ id: 'w1', name: 'Alex' }, { id: 'w2', name: 'Anna' }],
    journeys: {
      w1: { settings: { startDate: addDays(today, -(n - 1)) }, days },
      w2: { settings: { startDate: addDays(today, -40) }, days: days2 },
    },
  };
}

function finishedJourney() {
  const today = todayKey();
  const days = {};
  const per = kmToSteps(5.3, 0.7);
  for (let i = 0; i < 176; i++) days[addDays(today, -175 + i)] = { steps: per, source: 'shortcut', at: new Date().toISOString() };
  return { settings: { startDate: addDays(today, -175) }, days };
}

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(`${base}/api/journey`)).ok) return; } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error('server did not start');
}

await mkdir(out, { recursive: true });
await writeFile(dataFile, JSON.stringify(sampleJourney()));
const server = spawn('npx', ['next', 'start', '-p', String(PORT)], { cwd: root, stdio: 'ignore', env: { ...process.env, JOURNEY_KEY: '' } });

try {
  await waitForServer();
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: lang === 'ru' ? 'ru-RU' : 'en-GB' });
  await ctx.addInitScript((l) => { localStorage.setItem('rtm-lang', l); if (!localStorage.getItem('rtm-seen')) localStorage.setItem('rtm-seen', '99'); }, lang);
  const page = await ctx.newPage();

  const shot = async (name, url, { full = false, wait = 700 } = {}) => {
    await page.goto(base + url, { waitUntil: 'networkidle' });
    await page.waitForTimeout(wait);
    // Long pages: grow the viewport so the fixed tab bar sits at the real bottom.
    if (full) await page.setViewportSize({ width: 390, height: Math.max(844, await page.evaluate(() => document.documentElement.scrollHeight)) });
    await page.screenshot({ path: path.join(out, `${lang}-${name}.png`) });
    await page.setViewportSize({ width: 390, height: 844 });
    console.log(`${lang}-${name}.png`);
  };

  await shot('1-journey', '/', { full: true });
  await shot('2-map', '/map', { wait: 1200 });
  await shot('3-journal', '/journal', { full: true });
  await shot('4-settings', '/settings', { full: true });
  await shot('5-guide', '/guide', { full: true });

  // Arrival card: pretend the last place we saw was Bag End.
  await page.evaluate(() => localStorage.setItem('rtm-seen', '0'));
  await shot('6-arrival', '/', { wait: 1000 });
  await page.evaluate(() => localStorage.setItem('rtm-seen', '99'));

  await writeFile(dataFile, JSON.stringify(finishedJourney()));
  await shot('7-finale', '/', { wait: 1000 });

  await browser.close();
} finally {
  server.kill();
  await rm(dataFile, { force: true });
}
