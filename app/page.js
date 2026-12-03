'use client';
import { useApp } from '../components/AppProvider.js';
import { Gate, Progress, sceneSrc } from '../components/ui.js';
import Finale from '../components/Finale.js';
import { fmtInt, fmtKm } from '../lib/i18n.js';
import { stepsForMeKm, wpKm } from '../lib/journey.js';

export default function JourneyPage() {
  return (
    <Gate>
      <Journey />
    </Gate>
  );
}

function Journey() {
  const { summary: s, t, lang } = useApp();
  if (s.loc.done) return <Finale />;

  const { loc, settings } = s;
  const atPlace = loc.t < 0.15;
  const place = atPlace ? loc.current : loc.next;
  const goalPct = Math.round((s.todaySteps / s.dailyGoal) * 100);
  const next = s.nextStop;
  const kmToNext = next ? wpKm(next) - s.km : 0;

  return (
    <div className="journey">
      <header className="hero">
        <img src={sceneSrc(loc.current.scene)} alt="" />
        <div className="hero-text">
          <p className="eyebrow">{t('dayOfQuest', { day: s.day })}</p>
          <p className="muted">{atPlace ? t('youAreAt') : t('youAreNear')}</p>
          <h1 className="title">{place.name[lang]}</h1>
          <p className="story">{loc.current.text[lang]}</p>
        </div>
      </header>

      <section className="card">
        <div className="pair">
          <div>
            <p className="label">{t('walked')}</p>
            <p className="big">{fmtKm(lang, s.realKm)} <small>/ {fmtInt(lang, s.totalRealKm)} {t('km')}</small></p>
          </div>
          <div className="right">
            <p className="label">{t('inMiddleEarth')}</p>
            <p className="big">{fmtKm(lang, s.km)} <small>{t('km')}</small></p>
          </div>
        </div>
        <Progress value={loc.progress} />
        <p className="muted small center">{fmtInt(lang, s.totalSteps)} / {fmtInt(lang, s.totalStepsNeeded)} {t('stepsUnit')}</p>
        <p className="muted small center">{t('kmLeftLine', { km: fmtKm(lang, loc.kmLeft), scale: fmtKm(lang, s.scale) })}</p>
      </section>

      <section className="card">
        <p className="label">{t('today')}</p>
        <p className="big">{fmtInt(lang, s.todaySteps)} <small>{t('stepsUnit')}</small></p>
        <Progress value={s.todaySteps / s.dailyGoal} />
        <p className="muted small">
          {s.todaySteps === 0 ? t('noStepsYet') : goalPct >= 100 ? `✦ ${t('goalReached')}` : t('ofGoal', { pct: goalPct })}
        </p>
      </section>

      {next && (
        <section className="card next">
          <img src={sceneSrc(next.scene)} alt="" />
          <div>
            <p className="label">{t('nextStop')}</p>
            <h3>{next.name[lang]}</h3>
            <p className="muted small">
              {t('inKm', { km: fmtKm(lang, kmToNext), steps: fmtInt(lang, stepsForMeKm(kmToNext, settings)) })}
            </p>
          </div>
        </section>
      )}

      <OthersLines />
      {settings.showFrodo && <FrodoLine />}
    </div>
  );
}

function FrodoLine() {
  const { summary: s, t, lang } = useApp();
  const { aheadKm, loc, resting } = s.frodo;
  const km = fmtKm(lang, Math.abs(aheadKm));
  const line = aheadKm > 0.5 ? t('frodoAhead', { km }) : aheadKm < -0.5 ? t('frodoBehind', { km }) : t('frodoSame');
  const place = (loc.done ? loc.current : loc.t < 0.5 ? loc.current : loc.next).name[lang];
  return (
    <section className="card frodo">
      <span className="dot blue" />
      <div>
        <p>{line}</p>
        <p className="muted small">{t('frodoAt', { state: t(resting ? 'frodoResting' : 'frodoWalking'), place })}</p>
      </div>
    </section>
  );
}

function OthersLines() {
  const { summary: s, others, t, lang, nameOf } = useApp();
  return others.map(({ walker, summary: o }) => {
    const name = nameOf(walker);
    const diff = o.km - s.km;
    const km = fmtKm(lang, Math.abs(diff));
    const line = diff > 0.5 ? t('otherAhead', { name, km }) : diff < -0.5 ? t('otherBehind', { name, km }) : t('otherSame', { name });
    const place = (o.loc.done || o.loc.t < 0.5 ? o.loc.current : o.loc.next).name[lang];
    return (
      <section key={walker.id} className="card frodo">
        <span className="dot green" />
        <div>
          <p>{line}</p>
          <p className="muted small">{t('otherAt', { place, steps: fmtInt(lang, o.todaySteps) })}</p>
        </div>
      </section>
    );
  });
}
