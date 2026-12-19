import { Fragment } from 'react';
import { ArrowDown } from 'lucide-react';
import { site } from '../data/site';
import { useLang } from '../hooks/useLang';
import { asset } from '../lib/assets';

/** Marquee strip: confirmed skills/focus only, never invented claims. */
const tickerItems = Array.from(
  new Set([...site.focus, ...site.skills.flatMap((group) => group.items)]),
).slice(0, 14);

export function Hero() {
  const { t, pick } = useLang();

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__topline">
          <span className="hero__status">
            <span className="hero__status-dot" aria-hidden="true" />
            {pick(site.availability)}
          </span>
          <span className="hero__coords" aria-hidden="true">
            FZA3HA / FIELD STATION / 2026
          </span>
        </div>

        <h1 id="hero-title" className="hero__title">
          FZA3HA<span className="hero__title-dot">.</span>
        </h1>

        <div className="hero__lower">
          <div className="hero__copy">
            <div className="hero__sub">
              <p className="hero__role">
                <span>{pick(site.role)}</span>
                <span className="hero__role-sep" aria-hidden="true" />
                <span className="hero__role-tech">{t('hero.roleTech')}</span>
              </p>
              <p className="hero__tagline">{pick(site.tagline)}</p>
            </div>

            <div className="hero__actions">
              <a className="btn btn--primary" href="#work">
                {t('hero.ctaWork')}
                <ArrowDown className="nudge" aria-hidden="true" />
              </a>
              <a className="btn btn--ghost" href="#contact">
                {t('hero.ctaContact')}
              </a>
            </div>

            <ul className="hero__focus" aria-label={t('nav.expertise')}>
              {site.focus.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <a className="hero__scroll" href="#about">
              <span>{t('hero.scroll')}</span>
              <span className="hero__scroll-line" aria-hidden="true" />
            </a>
          </div>

          <div className="hero__stage">
            <div className="hero__plate">
              <div className="hero__emblem-frame">
                <span className="hero__ring hero__ring--solid" aria-hidden="true" />
                <span className="hero__ring hero__ring--dash" aria-hidden="true" />
                <img
                  className="hero__emblem"
                  src={asset('/logo/emblem.webp')}
                  alt={`${t('hero.emblemCaption')} FZA3HA`}
                  width={320}
                  height={320}
                />
              </div>
              <div className="hero__caption">
                <span>{t('hero.emblemCaption')}</span>
                <strong>FZA3HA</strong>
              </div>
            </div>
            <span className="hero__slip">{pick(site.availability)}</span>
          </div>
        </div>
      </div>

      <div className="ticker" aria-hidden="true">
        <div className="ticker__track">
          {[0, 1].map((copy) => (
            <div className="ticker__group" key={copy}>
              {tickerItems.map((item) => (
                <Fragment key={`${copy}-${item}`}>
                  <span className="ticker__item">{item}</span>
                  <span className="ticker__sep">+</span>
                </Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
