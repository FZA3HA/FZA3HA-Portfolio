import { MoonStar, Sparkles } from 'lucide-react';
import type { Project } from '../../data/types';
import { Pending } from '../../components/Pending';
import { useLang } from '../../hooks/useLang';
import { asset } from '../../lib/assets';
import { CaseLinks, LinkKindIcon, OrPending, Paragraphs } from './parts';

/**
 * FZA3HA Imsakiyah — a Ramadan night layout:
 * crescent hero, arch-framed builds (Full + Lite), then the story blocks.
 */
export function ImsakiyahCase({ project }: { project: Project }) {
  const { t, pick } = useLang();
  const cs = project.caseStudy;

  return (
    <div className="ims">
      <div className="container ims-hero">
        <div className="ims-hero__copy">
          <span className="case-kicker">
            <span>04</span> {pick(project.kind)} · {project.year}
          </span>
          <h1 className="ims-hero__title">{project.name}</h1>
          <p className="ims-hero__summary">{pick(project.summary)}</p>

          <div className="case-actions">
            {project.links.map((link, i) => (
              <a
                key={link.url}
                className={`btn ${i === 0 ? 'btn--primary' : 'btn--ghost'}`}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkKindIcon kind={link.kind} />
                {pick(link.label)}
              </a>
            ))}
          </div>
        </div>

        <div className="ims-hero__art" aria-hidden="true">
          <span className="ims-arch-outline" />
          <span className="ims-crescent" />
          <MoonStar className="ims-star" />
        </div>
      </div>

      <div className="container ims-builds-wrap">
        <span className="case-kicker">
          <span>01</span> {t('project.screenshots')}
        </span>
        {cs.screenshots.length > 0 ? (
          <div className="ims-builds">
            {cs.screenshots.map((shot, i) => {
              const link = project.links[i];
              return (
                <article className="ims-build" key={shot.src}>
                  <div className="ims-build__arch">
                    <img
                      src={asset(shot.src)}
                      alt={pick(shot.alt)}
                      loading="lazy"
                      width={1200}
                      height={750}
                    />
                  </div>
                  <div className="ims-build__body">
                    <span className="case-kicker">{String(i + 1).padStart(2, '0')}</span>
                    <h2>{link ? pick(link.label) : pick(shot.alt)}</h2>
                    {link && (
                      <a href={link.url} target="_blank" rel="noopener noreferrer">
                        {t('project.open')}
                        <LinkKindIcon kind={link.kind} />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <Pending />
        )}
      </div>

      <div className="container ims-story">
        <div className="ims-story__main">
          <section className="ims-block">
            <header className="case-block__head">
              <span className="case-kicker">02</span>
              <h2>{t('project.overview')}</h2>
            </header>
            <OrPending items={cs.overview} />
          </section>

          <section className="ims-block">
            <header className="case-block__head">
              <span className="case-kicker">03</span>
              <h2>{t('project.goal')}</h2>
            </header>
            <OrPending items={cs.goal} />
          </section>

          <section className="ims-block">
            <header className="case-block__head">
              <span className="case-kicker">04</span>
              <h2>{t('project.problem')}</h2>
            </header>
            <OrPending items={cs.problem} />
          </section>

          <section className="ims-block">
            <header className="case-block__head">
              <span className="case-kicker">05</span>
              <h2>{t('project.solution')}</h2>
            </header>
            <OrPending items={cs.solution} />
          </section>

          <section className="ims-block">
            <header className="case-block__head">
              <span className="case-kicker">06</span>
              <h2>{t('project.features')}</h2>
            </header>
            {cs.features.length > 0 ? (
              <ul className="ims-features">
                {cs.features.map((feature, i) => (
                  <li key={i}>
                    <Sparkles aria-hidden="true" />
                    {pick(feature)}
                  </li>
                ))}
              </ul>
            ) : (
              <Pending />
            )}
          </section>

          <section className="ims-block">
            <header className="case-block__head">
              <span className="case-kicker">07</span>
              <h2>{t('project.challenges')}</h2>
            </header>
            {cs.challenges.length > 0 ? (
              <Paragraphs items={cs.challenges} />
            ) : (
              <Pending />
            )}
          </section>
        </div>

        <aside className="ims-aside">
          <div className="ims-panel">
            <span className="micro-label">{t('project.technologies')}</span>
            {cs.technologies.length > 0 ? (
              <div className="case-tags">
                {cs.technologies.map((tech) => (
                  <span className="tag" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
            ) : (
              <Pending />
            )}
          </div>

          <div className="ims-panel">
            <span className="micro-label">{t('project.links')}</span>
            <CaseLinks links={project.links} className="case-links" />
          </div>
        </aside>
      </div>
    </div>
  );
}
