import { useEffect, useRef, useState } from 'react';
import { site } from '../data/site';
import { useLang } from '../hooks/useLang';
import { asset } from '../lib/assets';
import { reducedMotion } from '../lib/motion';

const SESSION_KEY = 'fza-intro-seen';
const BOOT_LINES = [
  'FZA3HA // FIELD INSTRUMENT',
  'SIGNAL LATTICE ....... ONLINE',
  'CALIBRATING STATIONS .. 04',
  'READY.',
];
const GLYPHS = '01/#+×=—·FZA3H';

/**
 * Cinematic entrance: emblem aperture, decoded wordmark, boot log and a
 * progress line. Max 2.4s, skippable, once per session, skipped entirely
 * for reduced motion. While it is up, the shell is hidden via
 * `html[data-intro]`.
 */
export function Intro() {
  const { t, pick } = useLang();
  const [state, setState] = useState<'hidden' | 'visible' | 'leaving'>(() => {
    if (sessionStorage.getItem(SESSION_KEY) === '1') return 'hidden';
    if (reducedMotion()) {
      sessionStorage.setItem(SESSION_KEY, '1');
      return 'hidden';
    }
    return 'visible';
  });
  const [lines, setLines] = useState(0);
  const [armed, setArmed] = useState(false);
  const wordRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (state !== 'visible') return;
    const timers = BOOT_LINES.map((_, index) =>
      window.setTimeout(() => {
        setLines(index + 1);
        if (index === BOOT_LINES.length - 1) setArmed(true);
      }, 350 + index * 420),
    );
    const auto = window.setTimeout(() => dismiss(), 2400);
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      window.clearTimeout(auto);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  useEffect(() => {
    if (state !== 'visible' || !wordRef.current) return;
    const final = 'FZA3HA';
    const started = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - started) / 1250);
      const keep = Math.floor(final.length * progress);
      const tail = Array.from(
        { length: final.length - keep },
        () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
      ).join('');
      if (wordRef.current) wordRef.current.textContent = final.slice(0, keep) + tail;
      if (progress < 1) raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [state]);

  useEffect(() => {
    if (state === 'visible') document.documentElement.dataset.intro = 'on';
    else delete document.documentElement.dataset.intro;
    return () => {
      delete document.documentElement.dataset.intro;
    };
  }, [state]);

  function dismiss() {
    sessionStorage.setItem(SESSION_KEY, '1');
    setState('leaving');
    window.setTimeout(() => setState('hidden'), 450);
  }

  if (state === 'hidden') return null;

  return (
    <section
      className={`intro${state === 'leaving' ? ' intro--leaving' : ''}`}
      aria-label="Intro"
    >
      <div className="intro__top mono">
        <span>FZA3HA // FIELD INSTRUMENT</span>
        <span>{pick(site.availability)}</span>
      </div>

      <div className="intro__core">
        <div className="intro__seal">
          <span className="intro__ring" aria-hidden="true" />
          <span className="intro__ring intro__ring--dash" aria-hidden="true" />
          <img src={asset('/logo/emblem.webp')} alt="" width={120} height={120} />
        </div>
        <span className="intro__word" ref={wordRef} aria-hidden="true" />
        <div className="intro__log mono" aria-live="polite">
          {BOOT_LINES.slice(0, lines).map((line) => (
            <span key={line}>{line}</span>
          ))}
        </div>
        <div className="intro__bar" aria-hidden="true">
          <span style={{ width: `${(lines / BOOT_LINES.length) * 100}%` }} />
        </div>
        <div className="intro__actions">
          <button className="btn btn--primary" type="button" onClick={dismiss} disabled={!armed}>
            {t('intro.enter')}
          </button>
          <button className="btn btn--quiet" type="button" onClick={dismiss}>
            {t('intro.skip')}
          </button>
        </div>
      </div>

      <div className="intro__foot mono">
        <span>SIGNAL FIELD · NIGHT PROTOCOL</span>
        <span>AR / EN</span>
      </div>
    </section>
  );
}
