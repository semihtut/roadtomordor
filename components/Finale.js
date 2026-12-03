'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useApp } from './AppProvider.js';
import { sceneSrc } from './ui.js';
import { fmtInt, fmtKm } from '../lib/i18n.js';
import { todayKey } from '../lib/journey.js';

export default function Finale() {
  const { summary: s, t, lang, api } = useApp();
  const [busy, setBusy] = useState(false);
  const newJourney = async () => {
    if (!confirm(t('newJourneyConfirm'))) return;
    setBusy(true);
    try { await api('PATCH', '/api/settings', { startDate: todayKey() }); } finally { setBusy(false); }
  };
  return (
    <div className="finale">
      <img src={sceneSrc('final-ring')} alt="" />
      <div className="finale-body">
        <p className="eyebrow">{t('finaleDay', { day: s.day })}</p>
        <h1 className="title">{t('finaleTitle')}</h1>
        <p className="story">{t('finaleText')}</p>
        <div className="stats">
          <div><b>{s.day}</b><span>{t('days')}</span></div>
          <div><b>{fmtKm(lang, s.totalKm)}</b><span>{t('km')}</span></div>
          <div><b>{fmtInt(lang, s.totalSteps)}</b><span>{t('stepsUnit')}</span></div>
        </div>
        <Link className="btn" href="/map">{t('seeMap')}</Link>
        <button className="btn ghost" disabled={busy} onClick={newJourney}>{t('newJourney')}</button>
      </div>
    </div>
  );
}
