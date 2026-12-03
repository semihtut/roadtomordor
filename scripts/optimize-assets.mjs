// Turns the raw art in assets-src/ (git-ignored, large) into the small files
// the app serves from public/. Re-run after adding or replacing any image.
//
//   assets-src/map/middle-earth.png  → public/map/middle-earth.webp (3000 px wide)
//   assets-src/scenes/<name>.(png|jpg) → public/scenes/<name>.webp (900 px wide)
//   assets-src/icon/icon.png          → public/icons/* (PWA + Apple touch icons)
//
// Usage: npm run assets:optimize
import sharp from 'sharp';
import { readdir, mkdir, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const src = (...p) => path.join(root, 'assets-src', ...p);
const out = (...p) => path.join(root, 'public', ...p);
const kb = async (f) => `${Math.round((await stat(f)).size / 1024)} KB`;

async function map() {
  const input = src('map', 'middle-earth.png');
  if (!existsSync(input)) return console.log('skip map (no assets-src/map/middle-earth.png)');
  await mkdir(out('map'), { recursive: true });
  const file = out('map', 'middle-earth.webp');
  await sharp(input).resize({ width: 3000 }).webp({ quality: 78 }).toFile(file);
  console.log('map', await kb(file));
}

async function scenes() {
  if (!existsSync(src('scenes'))) return;
  await mkdir(out('scenes'), { recursive: true });
  for (const f of (await readdir(src('scenes'))).filter((f) => /\.(png|jpe?g|webp)$/i.test(f))) {
    const file = out('scenes', f.replace(/\.\w+$/, '.webp'));
    await sharp(src('scenes', f)).resize({ width: 900, withoutEnlargement: true }).webp({ quality: 76 }).toFile(file);
    console.log('scene', path.basename(file), await kb(file));
  }
}

async function icons() {
  const input = src('icon', 'icon.png');
  if (!existsSync(input)) return;
  await mkdir(out('icons'), { recursive: true });
  // The emblem sits in the middle of a full-bleed square: crop in a little so it reads at small sizes.
  const meta = await sharp(input).metadata();
  const crop = Math.round(meta.width * 0.8);
  const base = sharp(input).extract({
    left: Math.round((meta.width - crop) / 2), top: Math.round((meta.height - crop) / 2), width: crop, height: crop,
  });
  for (const [name, size] of [['icon-192.png', 192], ['icon-512.png', 512], ['apple-touch-icon.png', 180]]) {
    await base.clone().resize(size, size).png().toFile(out('icons', name));
  }
  // Maskable: Android may cut a circle out of it, so keep the full (uncropped) art with padding.
  await sharp(input).resize(512, 512).png().toFile(out('icons', 'icon-maskable-512.png'));
  console.log('icons done');
}

await map();
await scenes();
await icons();
