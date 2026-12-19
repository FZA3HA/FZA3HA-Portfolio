import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Languages, Menu, X } from 'lucide-react';
import { site } from '../data/site';
import { useLang } from '../hooks/useLang';
import { asset } from '../lib/assets';
import { homePath } from '../lib/routes';
import { Clock } from './Clock';
import type { StringKey } from '../lib/i18n';

const links: { no: string; hash: string; key: StringKey }[] = [
  { no: '01', hash: 'about', key: 'nav.about' },
  { no: '02', hash: 'work', key: 'nav.work' },
  { no: '03', hash: 'expertise', key: 'nav.expertise' },
  { no: '04', hash: 'contact', key: 'nav.contact' },
];

export function Nav() {
  const { lang, t, pick } = useLang();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const home = homePath(lang);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const toggleLang = () => {
    const path = location.pathname;
    const next =
      lang === 'ar'
        ? path === '/'
          ? '/en'
          : `/en${path}`
        : path === '/en'
          ? '/'
          : path.replace(/^\/en(?=\/|$)/, '') || '/';
    navigate(next + location.search + location.hash);
  };

  return (
    <>
      <header className="site-nav">
        <div className="container site-nav__inner">
          <Link className="brand" to={home}>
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
          </Link>

          <nav className="nav-links" aria-label="Primary">
            {links.map((link) => (
              <Link key={link.hash} className="nav-link" to={`${home}#${link.hash}`}>
                <span className="nav-link__no" aria-hidden="true">
                  {link.no}
                </span>
                {t(link.key)}
              </Link>
            ))}
          </nav>

          <div className="nav-actions">
            <span className="nav-status" aria-hidden="true">
              <span className="nav-status__dot" />
              {pick(site.availability)}
            </span>
            <Clock />
            <button
              type="button"
              className="lang-toggle"
              onClick={toggleLang}
              aria-label={`${t('lang.switchLabel')} — ${t('lang.switch')}`}
            >
              <Languages aria-hidden="true" />
              <span className="lang-toggle__label">{t('lang.switch')}</span>
            </button>
            <button
              type="button"
              className="menu-btn"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t('nav.close') : t('nav.menu')}
            >
              {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="mobile-menu" id="mobile-menu">
          <ul className="mobile-menu__list">
            {links.map((link) => (
              <li key={link.hash}>
                <Link
                  className="mobile-menu__link"
                  to={`${home}#${link.hash}`}
                  onClick={() => setOpen(false)}
                >
                  <span className="mobile-menu__no" aria-hidden="true">
                    {link.no}
                  </span>
                  {t(link.key)}
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mobile-menu__foot">
            <span className="mobile-menu__status">{pick(site.availability)}</span>
            <span>FZA3HA © {new Date().getFullYear()}</span>
          </div>
        </div>
      )}
    </>
  );
}
