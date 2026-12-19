import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useLang } from '../hooks/useLang';
import { asset } from '../lib/assets';

const SESSION_KEY = 'fza-intro-seen';

/**
 * Short cinematic intro: emblem + wordmark, max 2.5s,
 * skippable, once per session, skipped entirely for reduced motion.
 */
export function Intro() {
  const { t } = useLang();
  const [state, setState] = useState<'hidden' | 'visible' | 'leaving'>(() => {
    if (sessionStorage.getItem(SESSION_KEY) === '1') return 'hidden';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      sessionStorage.setItem(SESSION_KEY, '1');
      return 'hidden';
    }
    return 'visible';
  });

  useEffect(() => {
    if (state !== 'visible') return;
    const timer = window.setTimeout(() => dismiss(), 2300);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  function dismiss() {
    sessionStorage.setItem(SESSION_KEY, '1');
    setState('leaving');
    window.setTimeout(() => setState('hidden'), 450);
  }

  if (state === 'hidden') return null;

  return (
    <div className={`intro${state === 'leaving' ? ' intro--leaving' : ''}`} role="status" aria-live="polite">
      <div className="intro__inner">
        <div className="intro__plate">
          <img className="intro__emblem" src={asset('/logo/emblem.webp')} alt="" width={112} height={112} />
        </div>
        <span className="intro__word">
          FZA3HA<span>.</span>
        </span>
        <div className="intro__bar" aria-hidden="true">
          <span />
        </div>
        <div className="intro__meta">
          <span>Software Engineer</span>
          <span>Portfolio 2.0</span>
        </div>
      </div>
      <button type="button" className="intro__skip" onClick={dismiss}>
        <X aria-hidden="true" />
        {t('intro.skip')}
      </button>
    </div>
  );
}
