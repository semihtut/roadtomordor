'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useApp } from '../../components/AppProvider.js';
import { Gate, KeyForm } from '../../components/ui.js';
import { fmtBig, fmtDate, fmtInt, fmtKm, fmtWhen } from '../../lib/i18n.js';
import { FRODO_DAYS, todayKey } from '../../lib/journey.js';

export default function SettingsPage() {
  return (
    <Gate>
      <Settings />
    </Gate>
  );
}

function Settings() {
  const { summary: s, data, t, lang, setLang, api, key } = useApp();
  const [error, setError] = useState('');
  const set = async (patch) => {
    setError('');
    try { await api('PATCH', '/api/settings', patch); } catch (e) { setError(e.message); }
  };
  const st = s.settings;

  return (
    <div className="page">
      <h1 className="title">{t('settingsTitle')}</h1>

      {data.storage === 'memory' && <div className="banner warn">{t('storageMemory')}</div>}

      <section className="card">
        <div className="row-between">
          <div>
            <h3>{t('shortcutTitle')}</h3>
            <p className="muted small">{s.lastSync ? `${t('connected')} · ${t('lastSync', { when: fmtWhen(lang, s.lastSync) })}` : t('notSynced')}</p>
          </div>
          <span className={`dot ${s.lastSync ? 'green' : 'grey'}`} />
        </div>
        <Link href="/guide" className="btn ghost wide">{t('howToShortcut')}</Link>
      </section>

      <section className="card list">
        <Row label={t('language')}>
          <div className="seg">
            {['en', 'ru'].map((l) => (
              <button key={l} className={lang === l ? 'on' : ''} onClick={() => setLang(l)}>{l === 'en' ? 'English' : 'Русский'}</button>
            ))}
          </div>
        </Row>
        <Row label={t('questStarted')}>
          <input type="date" value={st.startDate} max={todayKey()} onChange={(e) => e.target.value && set({ startDate: e.target.value })} />
        </Row>
        <Row label={t('stepLength')}>
          <NumberField value={st.stepLength} step="0.01" min="0.3" max="1.5" suffix={t('metres')} onSave={(v) => set({ stepLength: v })} />
        </Row>
        <Row label={t('dailyKm')}>
          <NumberField value={st.dailyKm} step="0.5" min="1" max="30" suffix={t('km')} onSave={(v) => set({ dailyKm: v })} />
        </Row>
        <Row label={t('showFrodo')}>
          <button className={`toggle ${st.showFrodo ? 'on' : ''}`} aria-pressed={st.showFrodo} onClick={() => set({ showFrodo: !st.showFrodo })}>
            <span />
          </button>
        </Row>
      </section>
      {error && <p className="error small">{error}</p>}

      <section className="card info">
        <p className="muted small">
          {t('totalNote', {
            daily: fmtKm(lang, st.dailyKm), goal: fmtInt(lang, s.dailyGoal), days: FRODO_DAYS,
            real: fmtInt(lang, s.totalRealKm), km: fmtInt(lang, s.totalKm), steps: fmtBig(lang, s.totalStepsNeeded),
            scale: fmtKm(lang, s.scale),
          })}
        </p>
        <p className="muted small">{t('questStarted')}: {fmtDate(lang, st.startDate, { day: 'numeric', month: 'long', year: 'numeric' })}</p>
      </section>

      {(data.keyRequired || key) && <KeyForm compact />}

      <button
        className="btn ghost wide"
        onClick={() => confirm(t('newJourneyConfirm')) && set({ startDate: todayKey() })}
      >
        {t('newJourney')}
      </button>
      <button
        className="btn danger wide"
        onClick={async () => {
          if (!confirm(t('resetConfirm'))) return;
          try { await api('DELETE', '/api/journey', { confirm: 'RESET' }); } catch (e) { setError(e.message); }
        }}
      >
        {t('resetAll')}
      </button>
    </div>
  );
}

function Row({ label, children }) {
  return (
    <div className="setting">
      <span>{label}</span>
      {children}
    </div>
  );
}

function NumberField({ value, suffix, onSave, ...props }) {
  const [v, setV] = useState(String(value));
  const commit = () => {
    const n = Number(v.replace(',', '.'));
    if (Number.isFinite(n) && n !== value) onSave(n);
    else setV(String(value));
  };
  return (
    <span className="numfield">
      <input
        type="number"
        inputMode="decimal"
        value={v}
        onChange={(e) => setV(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
        {...props}
      />
      <small>{suffix}</small>
    </span>
  );
}
