import { findWalker } from './store.js';

// Helpers shared by the route handlers in app/api/*.

export const keyRequired = () => Boolean(process.env.JOURNEY_KEY);

/** Accepts `Authorization: Bearer <key>`, `x-journey-key: <key>` or `?key=<key>`. */
export function authorized(request) {
  const secret = process.env.JOURNEY_KEY;
  if (!secret) return true; // local dev without a key
  const auth = request.headers.get('authorization') || '';
  const given =
    (auth.toLowerCase().startsWith('bearer ') ? auth.slice(7).trim() : '') ||
    request.headers.get('x-journey-key') ||
    new URL(request.url).searchParams.get('key') ||
    cookieKey(request) ||
    '';
  return timingSafeEqual(given.trim(), secret);
}

// The app also gets the key as an httpOnly cookie once it has sent it correctly,
// so an installed PWA stays connected even if its localStorage is lost.
export const KEY_COOKIE = 'rtm_key';
function cookieKey(request) {
  const m = (request.headers.get('cookie') || '').match(new RegExp(`(?:^|;\\s*)${KEY_COOKIE}=([^;]*)`));
  return m ? decodeURIComponent(m[1]) : '';
}

/** Set-Cookie value that remembers the key on this device for a year. */
export function keyCookie(request) {
  const secure = new URL(request.url).protocol === 'https:' ? '; Secure' : '';
  return `${KEY_COOKIE}=${encodeURIComponent(process.env.JOURNEY_KEY)}; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax${secure}`;
}

function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export const json = (data, status = 200) =>
  Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });

export const unauthorized = () => json({ error: 'Wrong or missing journey key' }, 401);

/** Today's date in JOURNEY_TZ, for Shortcut calls that send no date. */
export function serverToday() {
  const tz = process.env.JOURNEY_TZ || 'Europe/Helsinki';
  try {
    return new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

/** Reads JSON, or form/text bodies that iOS Shortcuts sometimes send. */
export async function readBody(request) {
  const text = await request.text();
  if (!text.trim()) return {};
  try {
    return JSON.parse(text);
  } catch {
    return Object.fromEntries(new URLSearchParams(text));
  }
}

/** Which walker a request is for: ?walker=w2 or body.walker; none → the first walker. */
export async function walkerOf(request, body = {}) {
  const id = new URL(request.url).searchParams.get('walker') || body.walker || '';
  return findWalker(String(id));
}

export const unknownWalker = () => json({ error: 'Unknown walker. Check "walker=" in the Shortcut address.' }, 404);
