'use client';
// The one piece of client state: language, journey key, the journey from the
// server (cached in localStorage for offline use) and its summary.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { summarize, todayKey } from '../lib/journey.js';
import { translate } from '../lib/i18n.js';
import { WAYPOINTS } from '../content/route.js';

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

const LS = { lang: 'rtm-lang', key: 'rtm-key', cache: 'rtm-cache', seen: 'rtm-seen' };
const read = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const write = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} };

export function AppProvider({ children }) {
  const [lang, setLangState] = useState('en');
  const [key, setKeyState] = useState('');
  const [data, setData] = useState(null); // { settings, days, storage, keyRequired }
  const [status, setStatus] = useState('loading'); // loading | ok | offline | unauthorized | error
  const [arrival, setArrival] = useState(null); // waypoint index to celebrate
  const [today, setToday] = useState(todayKey());

  const load = useCallback(async (k = key) => {
    setToday(todayKey());
    try {
      const res = await fetch('/api/journey', { headers: k ? { 'x-journey-key': k } : {}, cache: 'no-store' });
      if (res.status === 401) return setStatus('unauthorized');
      if (!res.ok) throw new Error(String(res.status));
      const json = await res.json();
      setData(json);
      setStatus('ok');
      write(LS.cache, JSON.stringify(json));
    } catch {
      setStatus(read(LS.cache) ? 'offline' : 'error');
    }
  }, [key]);

  // First run: language, key (?key= in the link wins), cached journey.
  useEffect(() => {
    const saved = read(LS.lang);
    const l = saved || (navigator.language?.toLowerCase().startsWith('ru') ? 'ru' : 'en');
    setLangState(l);
    document.documentElement.lang = l;

    const url = new URL(location.href);
    let k = read(LS.key) || '';
    if (url.searchParams.get('key')) {
      k = url.searchParams.get('key');
      write(LS.key, k);
      url.searchParams.delete('key');
      history.replaceState(null, '', url.pathname + url.search);
    }
    setKeyState(k);

    const cached = read(LS.cache);
    if (cached) try { setData(JSON.parse(cached)); } catch {}
    load(k);

    const onVisible = () => document.visibilityState === 'visible' && load(k);
    document.addEventListener('visibilitychange', onVisible);
    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
    return () => document.removeEventListener('visibilitychange', onVisible);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const summary = useMemo(() => (data ? summarize(data, today) : null), [data, today]);

  // Arrival cards: celebrate the newest major waypoint passed since last time.
  useEffect(() => {
    if (!summary || status === 'loading') return;
    const idx = summary.loc.index;
    const seenRaw = read(LS.seen);
    if (seenRaw == null) return write(LS.seen, String(idx));
    const seen = Number(seenRaw);
    if (idx > seen) {
      for (let i = idx; i > seen; i--) if (WAYPOINTS[i].major && !summary.loc.done) return setArrival(i);
      write(LS.seen, String(idx));
    } else if (idx < seen) write(LS.seen, String(idx)); // new journey / deleted days
  }, [summary, status]);

  const dismissArrival = useCallback(() => {
    if (summary) write(LS.seen, String(summary.loc.index));
    setArrival(null);
  }, [summary]);

  const setLang = useCallback((l) => {
    setLangState(l);
    write(LS.lang, l);
    document.documentElement.lang = l;
  }, []);

  const setKey = useCallback(async (k) => {
    setKeyState(k);
    write(LS.key, k || null);
    await load(k);
  }, [load]);

  /** Calls the API with the key; reloads the journey after a change. */
  const api = useCallback(async (method, path, body) => {
    const res = await fetch(path, {
      method,
      headers: { 'content-type': 'application/json', ...(key ? { 'x-journey-key': key } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(json.error || String(res.status));
    await load();
    return json;
  }, [key, load]);

  const t = useCallback((k, vars) => translate(lang, k, vars), [lang]);

  const value = { lang, setLang, t, key, setKey, data, summary, status, load, api, arrival, dismissArrival };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
