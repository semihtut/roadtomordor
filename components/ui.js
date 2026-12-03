'use client';
// Small shared pieces used by several screens.
import { useApp } from './AppProvider.js';

export const sceneSrc = (scene) => `/scenes/${scene}.webp`;

/** Shown instead of a screen while there is nothing to draw yet. */
export function Gate({ children }) {
  const { summary, status, t, load } = useApp();
  if (status === 'unauthorized') return <KeyForm />;
  if (!summary) {
    return (
      <div className="center-note">
        {status === 'error' ? (
          <>
            <p>{t('errorLoading')}</p>
            <button className="btn" onClick={() => load()}>{t('retry')}</button>
          </>
        ) : (
          <p className="loading">{t('loading')}</p>
        )}
      </div>
    );
  }
  return (
    <>
      {status === 'offline' && <div className="banner">{t('offline')}</div>}
      {children}
    </>
  );
}

export function KeyForm({ compact = false }) {
  const { t, setKey, status, key } = useApp();
  const wrong = status === 'unauthorized' && key;
  return (
    <form
      className={compact ? 'card keyform' : 'center-note keyform'}
      onSubmit={(e) => {
        e.preventDefault();
        setKey(new FormData(e.currentTarget).get('key').trim());
      }}
    >
      {!compact && <h1 className="title">{t('appName')}</h1>}
      <h3>{t('keyTitle')}</h3>
      <p className="muted small">{t('keyHint')}</p>
      <input name="key" type="password" autoComplete="off" defaultValue={key} placeholder={t('keyPlaceholder')} />
      {wrong && <p className="error small">{t('wrongKey')}</p>}
      <button className="btn" type="submit">{t('connect')}</button>
    </form>
  );
}

export function Progress({ value }) {
  return (
    <div className="progress" role="progressbar" aria-valuenow={Math.round(value * 100)} aria-valuemin={0} aria-valuemax={100}>
      <div style={{ width: `${Math.min(100, value * 100)}%` }} />
    </div>
  );
}
