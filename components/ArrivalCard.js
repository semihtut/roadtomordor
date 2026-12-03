'use client';
import { useApp } from './AppProvider.js';
import { sceneSrc } from './ui.js';
import { WAYPOINTS } from '../content/route.js';
import { fmtInt, fmtKm } from '../lib/i18n.js';
import { frodoDayAt, wpKm, stepsForMeKm } from '../lib/journey.js';

export default function ArrivalCard() {
  const { arrival, dismissArrival, summary: s, t, lang } = useApp();
  if (arrival == null || !s) return null;
  const w = WAYPOINTS[arrival];
  const km = wpKm(w);
  return (
    <div className="overlay" onClick={dismissArrival}>
      <div className="arrival" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <img src={sceneSrc(w.scene)} alt="" />
        <div className="arrival-body">
          <p className="eyebrow">{t('arrivedLabel', { day: s.day })}</p>
          <h2 className="title">{w.name[lang]}</h2>
          <p className="story">{w.text[lang]}</p>
          <p className="muted small">{t('arrivedStats', { km: fmtKm(lang, km), steps: fmtInt(lang, stepsForMeKm(km, s.settings)) })}</p>
          {s.settings.showFrodo && <p className="muted small">{t('frodoArrivedOn', { day: frodoDayAt(w.mi) })}</p>}
          <button className="btn" onClick={dismissArrival}>{t('continueJourney')}</button>
        </div>
      </div>
    </div>
  );
}
