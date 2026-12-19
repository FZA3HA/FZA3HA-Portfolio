import { site } from '../data/site';
import { useLang } from '../hooks/useLang';
import { Reveal } from '../components/Reveal';
import { SocialIcon } from '../components/SocialIcon';

export function About() {
  const { lang, t, pick } = useLang();

  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container about__grid">
        <Reveal className="about__side">
          <div className="section-meta">
            <span className="section-meta__index">01</span>
            <span className="section-meta__label">{t('about.eyebrow')}</span>
            <span className="section-meta__rule" aria-hidden="true" />
          </div>
          <h2 className="section-title about__title" id="about-title">
            {t('about.title')}
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="about__body">
            {site.bio[lang].map((paragraph, i) => (
              <p key={paragraph.slice(0, 24)} className={i === 0 ? 'about__lead' : undefined}>
                {paragraph}
              </p>
            ))}
          </div>

          <dl className="ledger">
            {site.facts.map((fact) => (
              <div className="ledger__row" key={fact.label.en}>
                <dt>{pick(fact.label)}</dt>
                <dd>{pick(fact.value)}</dd>
              </div>
            ))}
          </dl>

          <div className="about__connect">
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
        </Reveal>
      </div>
    </section>
  );
}
