'use client';
// The one piece of client state: language, journey key, which walker this phone
// belongs to, every walker's journey from the server (cached in localStorage for
// offline use) and their summaries.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { summarize, todayKey } from '../lib/journey.js';
import { translate } from '../lib/i18n.js';
import { WAYPOINTS } from '../content/route.js';

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

const LS = { lang: 'rtm-lang', key: 'rtm-key', cache: 'rtm-cache', walker: 'rtm-walker' };
// Last place celebrated with an arrival card, per walker ('rtm-seen' was used before walkers existed).
const seenKey = (id) => (id === 'w1' ? 'rtm-seen' : `rtm-seen-${id}`);
const read = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const write = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} };

export function AppProvider({ children }) {
  const [lang, setLangState] = useState('en');
  const [key, setKeyState] = useState('');
  const [data, setData] = useState(null); // { walkers: [{ id, name, settings, days }], storage, keyRequired }
  const [walkerId, setWalkerId] = useState('');
  const [status, setStatus] = useState('loading'); // loading | ok | offline | unauthorized | error
  const [arrival, setArrival] = useState(null); // waypoint index to celebrate
  const [today, setToday] = useState(todayKey());

  // Always the latest key, also inside listeners registered on first render
  // (a stale key there made the app ask for it again after every reopen).
  const keyRef = useRef('');
  const load = useCallback(async (k = keyRef.current) => {
    setToday(todayKey());
    try {
      const res = await fetch('/api/journey', { headers: k ? { 'x-journey-key': k } : {}, cache: 'no-store' });
      if (res.status === 401) return setStatus('unauthorized');
      if (!res.ok) throw new Error(String(res.status));
      const json = await res.json();
      if (json.journeyKey && json.journeyKey !== keyRef.current) {
        keyRef.current = json.journeyKey;
        setKeyState(json.journeyKey);
        write(LS.key, json.journeyKey);
      }
      delete json.journeyKey; // not kept in the offline cache
      setData(json);
      setStatus('ok');
      write(LS.cache, JSON.stringify(json));
    } catch {
      setStatus(read(LS.cache) ? 'offline' : 'error');
    }
  }, []);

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
    keyRef.current = k;
    setKeyState(k);
    // ?walker=w2 in the link: this phone belongs to that walker.
    const w = url.searchParams.get('walker') || read(LS.walker) || '';
    if (url.searchParams.get('walker')) {
      write(LS.walker, w);
      url.searchParams.delete('walker');
      history.replaceState(null, '', url.pathname + url.search);
    }
    setWalkerId(w);

    const cached = read(LS.cache);
    if (cached) try { const c = JSON.parse(cached); if (c.walkers) setData(c); } catch {}
    load(k);

    const onVisible = () => document.visibilityState === 'visible' && load();
    document.addEventListener('visibilitychange', onVisible);
    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
    return () => document.removeEventListener('visibilitychange', onVisible);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const me = data?.walkers?.find((w) => w.id === walkerId) || data?.walkers?.[0] || null;
  const summary = useMemo(() => (me ? summarize(me, today) : null), [me, today]);
  const others = useMemo(
    () => (data?.walkers || []).filter((w) => w !== me).map((w) => ({ walker: w, summary: summarize(w, today) })),
    [data, me, today],
  );

  // Arrival cards: celebrate the newest major waypoint passed since last time.
  useEffect(() => {
    if (!summary || !me || status === 'loading') return;
    const key = seenKey(me.id);
    const idx = summary.loc.index;
    const seenRaw = read(key);
    if (seenRaw == null) return write(key, String(idx));
    const seen = Number(seenRaw);
    if (idx > seen) {
      for (let i = idx; i > seen; i--) if (WAYPOINTS[i].major && !summary.loc.done) return setArrival(i);
      write(key, String(idx));
    } else if (idx < seen) write(key, String(idx)); // new journey / deleted days
    setArrival(null);
  }, [summary, status, me]);

  const dismissArrival = useCallback(() => {
    if (summary && me) write(seenKey(me.id), String(summary.loc.index));
    setArrival(null);
  }, [summary, me]);

  const setWalker = useCallback((id) => {
    setWalkerId(id);
    write(LS.walker, id);
  }, []);

  const setLang = useCallback((l) => {
    setLangState(l);
    write(LS.lang, l);
    document.documentElement.lang = l;
  }, []);

  const setKey = useCallback(async (k) => {
    keyRef.current = k;
    setKeyState(k);
    write(LS.key, k || null);
    await load(k);
  }, [load]);

  /** Calls the API with the key; reloads the journey after a change. */
  const api = useCallback(async (method, path, body, { forWalker = true } = {}) => {
    if (forWalker && me) path += `${path.includes('?') ? '&' : '?'}walker=${me.id}`;
    const res = await fetch(path, {
      method,
      headers: { 'content-type': 'application/json', ...(key ? { 'x-journey-key': key } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(json.error || String(res.status));
    await load();
    return json;
  }, [key, load, me]);

  const t = useCallback((k, vars) => translate(lang, k, vars), [lang]);
  /** A walker's name, or "Walker 2" until they set one. */
  const nameOf = useCallback(
    (w) => w?.name || translate(lang, 'walkerN', { n: (data?.walkers || []).indexOf(w) + 1 || 1 }),
    [lang, data],
  );

  const value = {
    lang, setLang, t, key, setKey, data, me, setWalker, nameOf, summary, others,
    status, load, api, arrival, dismissArrival,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
