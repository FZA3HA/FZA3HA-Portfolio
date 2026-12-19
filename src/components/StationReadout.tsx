import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SocialIcon } from './SocialIcon';
import { site } from '../data/site';
import { projects } from '../data/projects';
import { useLang } from '../hooks/useLang';
import { projectPath } from '../lib/routes';

interface StationReadoutProps {
  station: string | null;
  onClear: () => void;
}

/**
 * Large typographic readout for the current station.
 * Idle → identity; project → confirmed project data; contact → real channels.
 */
export function StationReadout({ station, onClear }: StationReadoutProps) {
  const { lang, t, pick } = useLang();
  const project = station ? projects.find((item) => item.slug === station) : undefined;

  if (station === 'contact') {
    return (
      <section className="readout readout--contact" aria-live="polite">
        <div className="readout__top mono">
          <span className="readout__no">00</span>
          <span className="readout__label">{t('contact.eyebrow')}</span>
          <span className="readout__line" aria-hidden="true" />
        </div>
        <p className="readout__name">{t('contact.title')}</p>
        <p className="readout__summary">{t('contact.lead')}</p>
        <div className="readout__links">
          <a href={`mailto:${site.email}`} dir="ltr">
            {site.email}
          </a>
          <a href={site.telegram.url} target="_blank" rel="noopener noreferrer" dir="ltr">
            {site.telegram.handle}
          </a>
          {site.socials.map((social) => (
            <a key={social.id} href={social.url} target="_blank" rel="noopener noreferrer">
              <SocialIcon name={social.icon} />
              {social.label}
            </a>
          ))}
        </div>
        <div className="readout__actions">
          <button className="btn btn--quiet" type="button" onClick={onClear}>
            {t('instrument.tuneOut')}
          </button>
        </div>
      </section>
    );
  }

  if (project) {
    const index = projects.findIndex((item) => item.slug === project.slug);
    return (
      <section className="readout" aria-live="polite">
        <div className="readout__top mono">
          <span className="readout__no">{String(index + 1).padStart(2, '0')}</span>
          <span className="readout__label">{pick(project.kind)}</span>
          <span className="readout__line" aria-hidden="true" />
        </div>
        <p className="readout__name">{project.name}</p>
        <div className="readout__meta mono">
          <b>{pick(project.kind)}</b>
          {project.year && <span>{project.year}</span>}
          <span>{project.status === 'wip' ? t('work.status.wip') : t('work.status.live')}</span>
        </div>
        <p className="readout__summary">{pick(project.summary)}</p>
        {project.tags.length > 0 && (
          <div className="readout__tags">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        )}
        <div className="readout__actions">
          <Link className="btn btn--primary" to={projectPath(lang, project.slug)}>
            {t('work.caseStudy')}
            <ArrowUpRight aria-hidden="true" />
          </Link>
          <button className="btn btn--quiet" type="button" onClick={onClear}>
            {t('instrument.tuneOut')}
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="readout" aria-live="polite">
      <div className="readout__top mono">
        <span className="readout__no">00</span>
        <span className="readout__label">{t('instrument.standby')}</span>
        <span className="readout__line" aria-hidden="true" />
      </div>
      <p className="readout__name">FZA3HA</p>
      <div className="readout__meta mono">
        <span>{pick(site.role)}</span>
        <span>{t('hero.roleTech')}</span>
      </div>
      <p className="readout__summary">{t('instrument.standbySummary')}</p>
      <div className="readout__tags">
        {site.focus.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </section>
  );
}
