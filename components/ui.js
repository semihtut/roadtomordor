'use client';
// Small shared pieces used by several screens.
import { useEffect, useState } from 'react';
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

/** The address the iPhone Shortcut calls; the Statistics variable goes after "steps=". */
export function useShortcutUrl() {
  const { key, me, lang } = useApp();
  const [origin, setOrigin] = useState('');
  useEffect(() => setOrigin(location.origin), []);
  const k = key ? encodeURIComponent(key) : 'YOUR-KEY';
  const walker = me && me.id !== 'w1' ? `&walker=${me.id}` : '';
  const url = `${origin}/api/steps?key=${k}${walker}&format=text${lang === 'ru' ? '&lang=ru' : ''}&steps=`;
  return { url, masked: key ? url.replace(k, '••••••') : url };
}

export function CopyBox({ text, masked }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="copy">
      <code>{masked ?? text}</code>
      <button
        className="btn small"
        onClick={async () => {
          try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {}
        }}
      >
        {copied ? '✓' : 'Copy'}
      </button>
    </div>
  );
}
