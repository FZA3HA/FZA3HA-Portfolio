import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { site } from '../data/site';
import { useLang } from '../hooks/useLang';
import { asset } from '../lib/assets';
import { homePath } from '../lib/routes';
import { SocialIcon } from './SocialIcon';

export function Footer() {
  const { lang, t, pick } = useLang();
  const home = homePath(lang);
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer__top">
        <div className="site-footer__brand">
          <div className="brand">
            <span className="brand__plate">
              <img
                className="brand__mark"
                src={asset('/logo/emblem.webp')}
                alt=""
                width={38}
                height={38}
              />
            </span>
            <span className="brand__text">
              <span className="brand__word">FZA3HA</span>
              <span className="brand__sub">{pick(site.role)}</span>
            </span>
          </div>
          <p>{t('meta.desc')}</p>
          <div className="social-row">
            {site.socials.map((social) => (
              <a
                key={social.id}
                className="social-btn"
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <SocialIcon name={social.icon} />
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <div className="footer-col">
          <h2 className="footer-col__title">{t('footer.nav')}</h2>
          <ul>
            <li>
              <Link to={`${home}#about`}>{t('nav.about')}</Link>
            </li>
            <li>
              <Link to={`${home}#work`}>{t('nav.work')}</Link>
            </li>
            <li>
              <Link to={`${home}#expertise`}>{t('nav.expertise')}</Link>
            </li>
            <li>
              <Link to={`${home}#contact`}>{t('nav.contact')}</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h2 className="footer-col__title">{t('footer.contact')}</h2>
          <ul>
            <li>
              <a dir="ltr" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            <li>
              <a dir="ltr" href={site.telegram.url} target="_blank" rel="noopener noreferrer">
                {site.telegram.handle}
              </a>
            </li>
            <li>
              <Link to={`${home}#contact`}>{t('nav.contact')}</Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Decorative watermark is drawn in CSS so it stays out of the reading order. */}
      <div className="container" aria-hidden="true">
        <div className="site-footer__word" />
      </div>

      <div className="container site-footer__bottom">
        <span>
          © {year} FZA3HA · {t('footer.rights')}
        </span>
        <button
          type="button"
          className="to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <ArrowUp aria-hidden="true" />
          {t('footer.backToTop')}
        </button>
      </div>
    </footer>
  );
}
