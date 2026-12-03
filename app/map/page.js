'use client';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useApp } from '../../components/AppProvider.js';
import { Gate } from '../../components/ui.js';
import { MAP, WAYPOINTS } from '../../content/route.js';
import { routePath, walkedPath } from '../../lib/journey.js';
import { fmtKm } from '../../lib/i18n.js';

const ROAD = routePath();
const MAX_SCALE = 6;

export default function MapPage() {
  return (
    <Gate>
      <MapView />
    </Gate>
  );
}

function MapView() {
  const { summary: s, others, nameOf, t, lang } = useApp();
  const box = useRef(null);
  const [size, setSize] = useState(null); // viewport size in px
  const [view, setView] = useState(null); // { scale, x, y }: map px offset at scale
  const pointers = useRef(new Map());
  const gesture = useRef(null);

  // Scale 1 = map width fits the screen width.
  const base = size ? size.w / MAP.width : 1;

  const clamp = useCallback((v) => {
    if (!size) return v;
    const scale = Math.min(MAX_SCALE, Math.max(1, v.scale));
    const w = MAP.width * base * scale;
    const h = MAP.height * base * scale;
    const x = Math.min(0, Math.max(size.w - w, v.x));
    const y = h <= size.h ? (size.h - h) / 2 : Math.min(0, Math.max(size.h - h, v.y));
    return { scale, x, y };
  }, [size, base]);

  const centerOn = useCallback((pt, scale = 2.4) => {
    if (!size) return;
    const k = base * scale;
    setView(clamp({ scale, x: size.w / 2 - pt.x * k, y: size.h * 0.42 - pt.y * k }));
  }, [size, base, clamp]);

  useLayoutEffect(() => {
    const el = box.current;
    const measure = () => setSize({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (size && !view) centerOn(s.loc.point);
  }, [size, view, centerOn, s.loc.point]);

  const zoomAt = (cx, cy, factor, from = view) => {
    const scale = Math.min(MAX_SCALE, Math.max(1, from.scale * factor));
    const f = scale / from.scale;
    return clamp({ scale, x: cx - (cx - from.x) * f, y: cy - (cy - from.y) * f });
  };

  const rel = (e) => {
    const r = box.current.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const onDown = (e) => {
    box.current.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, rel(e));
    gesture.current = null;
  };
  const onMove = (e) => {
    if (!pointers.current.has(e.pointerId) || !view) return;
    const prev = [...pointers.current.values()];
    pointers.current.set(e.pointerId, rel(e));
    const now = [...pointers.current.values()];
    if (now.length === 1) {
      const p = prev[0], n = now[0];
      setView((v) => clamp({ ...v, x: v.x + n.x - p.x, y: v.y + n.y - p.y }));
    } else if (now.length === 2) {
      const d = (a) => Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y);
      const mid = { x: (now[0].x + now[1].x) / 2, y: (now[0].y + now[1].y) / 2 };
      const pmid = { x: (prev[0].x + prev[1].x) / 2, y: (prev[0].y + prev[1].y) / 2 };
      setView((v) => zoomAt(mid.x, mid.y, d(now) / d(prev), { ...v, x: v.x + mid.x - pmid.x, y: v.y + mid.y - pmid.y }));
    }
  };
  const onUp = (e) => pointers.current.delete(e.pointerId);
  const onWheel = (e) => {
    if (!view) return;
    const p = rel(e);
    setView(zoomAt(p.x, p.y, e.deltaY < 0 ? 1.15 : 1 / 1.15));
  };
  const onDouble = (e) => {
    const p = rel(e);
    setView(zoomAt(p.x, p.y, view.scale >= MAX_SCALE - 0.1 ? 1 / MAX_SCALE : 2));
  };

  const k = view ? base * view.scale : base;
  const u = 1 / k; // one screen pixel in map units
  const me = s.loc.point;
  const frodo = s.frodo.loc.point;
  const showFrodo = s.settings.showFrodo && Math.abs(s.frodo.aheadKm) > 0.5;

  return (
    <div className="mapscreen">
      <div
        ref={box}
        className="mapbox"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onWheel={onWheel}
        onDoubleClick={onDouble}
      >
        {view && (
          <div
            className="maplayer"
            style={{ width: MAP.width * k, height: MAP.height * k, transform: `translate3d(${view.x}px, ${view.y}px, 0)` }}
          >
            <img src={MAP.src} alt="" draggable={false} />
            <svg viewBox={`0 0 ${MAP.width} ${MAP.height}`}>
              {/* Dark casing under each line keeps the route readable over the busy map. */}
              <path d={ROAD} className="road-casing" strokeWidth={6 * u} />
              <path d={ROAD} className="road" strokeWidth={2.6 * u} strokeDasharray={`${7 * u} ${6 * u}`} />
              <path d={walkedPath(s.km)} className="walked-casing" strokeWidth={9 * u} />
              <path d={walkedPath(s.km)} className="walked" strokeWidth={4.5 * u} />
              {WAYPOINTS.map((w, i) => (
                <g key={w.id}>
                  <circle cx={w.x} cy={w.y} r={(w.major ? 4.5 : 3) * u} className={i <= s.loc.index ? 'wp passed' : 'wp'} strokeWidth={1.5 * u} />
                  {w.major && (
                    <text
                      x={w.x + (w.labelSide === 'left' ? -9 : 9) * u}
                      y={w.y + 4 * u}
                      fontSize={12.5 * u}
                      strokeWidth={3 * u}
                      textAnchor={w.labelSide === 'left' ? 'end' : 'start'}
                      className={i <= s.loc.index ? 'label passed' : 'label'}
                    >
                      {(w.short || w.name)[lang]}
                    </text>
                  )}
                </g>
              ))}
              {others.map(({ walker, summary: o }) => (
                <g key={walker.id}>
                  <circle cx={o.loc.point.x} cy={o.loc.point.y} r={6.5 * u} className="other" strokeWidth={2 * u} />
                  <text x={o.loc.point.x} y={o.loc.point.y - 11 * u} fontSize={12 * u} strokeWidth={3 * u} textAnchor="middle" className="label other-name">
                    {nameOf(walker)}
                  </text>
                </g>
              ))}
              {showFrodo && (
                <g>
                  <circle cx={frodo.x} cy={frodo.y} r={6 * u} className="frodo" strokeWidth={2 * u} />
                </g>
              )}
              <circle cx={me.x} cy={me.y} r={16 * u} className="me-pulse" />
              <circle cx={me.x} cy={me.y} r={7.5 * u} className="me" strokeWidth={2.5 * u} />
            </svg>
          </div>
        )}
      </div>

      <div className="map-top">
        <h1 className="title small">{t('mapTitle')}</h1>
        <div className="legend">
          <span><i className="dot gold" />{t('you')}</span>
          {others.map(({ walker }) => <span key={walker.id}><i className="dot green" />{nameOf(walker)}</span>)}
          {showFrodo && <span><i className="dot blue" />{t('frodo')}</span>}
        </div>
      </div>

      <div className="map-sheet card">
        <div>
          <p className="label">{s.loc.done ? t('youAreAt') : t('between')}</p>
          <h3>
            {s.loc.done ? s.loc.current.name[lang] : <>{s.loc.current.name[lang]} <span className="muted">→</span> {s.loc.next.name[lang]}</>}
          </h3>
          {!s.loc.done && <p className="muted small">{t('toGo', { km: fmtKm(lang, s.loc.kmToNext) })}</p>}
        </div>
        <button className="btn small" onClick={() => centerOn(me)}>{t('centerOnMe')}</button>
      </div>
    </div>
  );
}
