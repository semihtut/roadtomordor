// Draws the whole road, every waypoint (with its id) and a coordinate grid on
// top of the map, so waypoint positions can be checked by eye.
//
// Usage: npm run map:debug [-- --km 1600]   → .data/map-debug.jpg
// The optional --km shows where the marker would be at that distance.
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { WAYPOINTS, MAP } from '../content/route.js';
import { routePath, walkedPath, locate } from '../lib/journey.js';

const root = path.resolve(import.meta.dirname, '..');
const kmArg = process.argv.indexOf('--km');
const km = kmArg > -1 ? Number(process.argv[kmArg + 1]) : null;
const { width: W, height: H } = MAP;

let grid = '';
for (let x = 0; x <= W; x += 50) grid += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="#f0f" stroke-width="${x % 100 ? 0.4 : 1}" opacity=".5"/>${x % 100 ? '' : `<text x="${x + 2}" y="12" fill="#0f0" font-size="11">${x}</text>`}`;
for (let y = 0; y <= H; y += 50) grid += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="#f0f" stroke-width="${y % 100 ? 0.4 : 1}" opacity=".5"/>${y % 100 ? '' : `<text x="2" y="${y - 2}" fill="#0f0" font-size="11">${y}</text>`}`;

const dots = WAYPOINTS.map((w) => `
  <circle cx="${w.x}" cy="${w.y}" r="${w.major ? 6 : 4}" fill="${w.major ? '#ffd54a' : '#fff'}" stroke="#000" stroke-width="1.5"/>
  <text x="${w.x + 8}" y="${w.y + 4}" font-family="sans-serif" font-size="12" fill="#fff" stroke="#000" stroke-width="3" paint-order="stroke">${w.id} · ${w.mi}mi</text>`).join('');

let marker = '';
if (km != null) {
  const loc = locate(km);
  marker = `<path d="${walkedPath(km)}" fill="none" stroke="#e33" stroke-width="6"/>
    <circle cx="${loc.point.x}" cy="${loc.point.y}" r="10" fill="#e33" stroke="#fff" stroke-width="3"/>`;
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${grid}
  <path d="${routePath()}" fill="none" stroke="#ffd54a" stroke-width="3" stroke-dasharray="4 6"/>${marker}${dots}</svg>`;

await mkdir(path.join(root, '.data'), { recursive: true });
const file = path.join(root, '.data', 'map-debug.jpg');
await sharp(path.join(root, 'public', MAP.src))
  .resize(W, H)
  .composite([{ input: Buffer.from(svg) }])
  .jpeg({ quality: 85 })
  .toFile(file);
console.log(file);
