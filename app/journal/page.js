'use client';
import { useState } from 'react';
import { useApp } from '../../components/AppProvider.js';
import { Gate } from '../../components/ui.js';
import { WAYPOINTS } from '../../content/route.js';
import { fmtDate, fmtInt, fmtKm } from '../../lib/i18n.js';
import { stepsToKm } from '../../lib/journey.js';

export default function JournalPage() {
  return (
    <Gate>
      <Journal />
    </Gate>
  );
}

function Journal() {
  const { summary: s, t, lang } = useApp();
  const goal = s.dailyGoal;
  const max = Math.max(goal * 1.25, ...s.week.map((d) => d.steps));
  const [adding, setAdding] = useState(false);

  return (
    <div className="page">
      <h1 className="title">{t('journalTitle')}</h1>

      <section className="card">
        <div className="pair">
          <div>
            <p className="label">{t('thisWeek')}</p>
            <p className="big">{fmtInt(lang, s.weekSteps)} <small>{t('stepsUnit')}</small></p>
          </div>
          <div className="right">
            <p className="label">{t('walked')}</p>
            <p className="big">{fmtKm(lang, stepsToKm(s.weekSteps, s.settings.stepLength))} <small>{t('km')}</small></p>
          </div>
        </div>
        <div className="bars">
          <div className="goal-line" style={{ bottom: `${(goal / max) * 100}%` }}><span>{t('goal')}</span></div>
          {s.week.map((d) => (
            <div key={d.date} className={`bar ${d.date === s.today ? 'today' : ''}`}>
              <div style={{ height: `${(d.steps / max) * 100}%` }} className={d.steps >= goal ? 'hit' : ''} />
              <span>{fmtDate(lang, d.date, { weekday: 'narrow' })}</span>
            </div>
          ))}
        </div>
      </section>

      {adding ? <AddForm onDone={() => setAdding(false)} /> : (
        <button className="btn ghost wide" onClick={() => setAdding(true)}>+ {t('addByHand')}</button>
      )}

      {s.history.length === 0 ? (
        <p className="muted center">{t('noHistory')}</p>
      ) : (
        <>
        <p className="muted small center">{t('tapToEdit')}</p>
        <ul className="days card">
          {s.history.map((d) => <DayRow key={`${d.date}-${d.steps}`} d={d} />)}
        </ul>
        </>
      )}
    </div>
  );
}

function DayRow({ d }) {
  const { t, lang, api } = useApp();
  const [mode, setMode] = useState('closed'); // closed | open | edit
  const [steps, setSteps] = useState(String(d.steps));
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const w = WAYPOINTS[d.index];
  const longDate = fmtDate(lang, d.date, { day: 'numeric', month: 'long' });

  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await api('POST', '/api/steps', { date: d.date, steps, source: 'manual' });
      setMode('closed');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <li onClick={() => mode !== 'edit' && setMode(mode === 'closed' ? 'open' : 'closed')}>
      <div className="day-main">
        <div>
          <p>{fmtDate(lang, d.date, { weekday: 'short', day: 'numeric', month: 'short' })}</p>
          <p className="muted small">{w.name[lang]} · {fmtKm(lang, d.km)} {t('km')}</p>
        </div>
        <div className="right">
          <p className="num">{fmtInt(lang, d.steps)}</p>
          <p className="muted small">{t(d.source === 'manual' ? 'viaManual' : 'viaShortcut')}</p>
        </div>
      </div>

      {mode === 'open' && (
        <div className="row" onClick={(e) => e.stopPropagation()}>
          <button
            className="btn danger small"
            onClick={async () => {
              if (confirm(`${t('delete')}: ${longDate}?`)) await api('DELETE', `/api/steps?date=${d.date}`);
            }}
          >
            {t('delete')}
          </button>
          <button className="btn small" onClick={() => { setSteps(String(d.steps)); setMode('edit'); }}>{t('edit')}</button>
        </div>
      )}

      {mode === 'edit' && (
        <form className="edit-day" onSubmit={save} onClick={(e) => e.stopPropagation()}>
          <label>
            {t('stepsOn', { date: longDate })}
            <input autoFocus inputMode="numeric" pattern="[0-9 ,.]*" required value={steps} onChange={(e) => setSteps(e.target.value)} />
          </label>
          {error && <p className="error small">{error}</p>}
          <div className="row">
            <button type="button" className="btn ghost small" onClick={() => { setMode('closed'); setError(''); }}>{t('cancel')}</button>
            <button type="submit" className="btn small" disabled={busy}>{t('save')}</button>
          </div>
        </form>
      )}
    </li>
  );
}

function AddForm({ onDone }) {
  const { t, api, summary: s } = useApp();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  return (
    <form
      className="card form"
      onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        setBusy(true);
        setError('');
        try {
          await api('POST', '/api/steps', { date: f.get('date'), steps: f.get('steps'), source: 'manual' });
          onDone();
        } catch (err) {
          setError(err.message);
        } finally {
          setBusy(false);
        }
      }}
    >
      <h3>{t('addByHand')}</h3>
      <label>{t('date')}<input name="date" type="date" defaultValue={s.today} max={s.today} required /></label>
      <label>{t('steps')}<input name="steps" inputMode="numeric" pattern="[0-9 ,.]*" required placeholder="10000" /></label>
      <p className="muted small">{t('replaceNote')}</p>
      {error && <p className="error small">{error}</p>}
      <div className="row">
        <button type="button" className="btn ghost" onClick={onDone}>{t('cancel')}</button>
        <button type="submit" className="btn" disabled={busy}>{t('save')}</button>
      </div>
    </form>
  );
}
