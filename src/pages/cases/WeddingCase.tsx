import type { Project } from '../../data/types';
import { Pending } from '../../components/Pending';
import { useLang } from '../../hooks/useLang';
import { asset } from '../../lib/assets';
import { CaseLinks, LinkKindIcon, OrPending, Paragraphs } from './parts';

/**
 * Wedding Invitation — an invitation card, not a dashboard:
 * centred card hero, an arch photo, chapters and numbered "reasons".
 */
export function WeddingCase({ project }: { project: Project }) {
  const { t, pick } = useLang();
  const cs = project.caseStudy;
  const shot = cs.screenshots[0];

  return (
    <div className="wedding">
      <div className="container">
        <header className="wedding-card">
          <span className="wedding-card__orn" aria-hidden="true">
            ✦
          </span>
          <span className="case-kicker">
            <span>03</span> {pick(project.kind)} · {project.year}
          </span>
          <h1 className="wedding-card__title">{project.name}</h1>
          <div className="wedding-card__rule" aria-hidden="true">
            <span>✦</span>
          </div>
          <p className="wedding-card__summary">{pick(project.summary)}</p>

          {project.tags.length > 0 && (
            <div className="case-tags wedding-card__tags">
              {project.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="case-actions wedding-card__actions">
            {project.links.map((link) => (
              <a
                key={link.url}
                className="btn btn--primary"
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkKindIcon kind={link.kind} />
                {pick(link.label)}
              </a>
            ))}
          </div>
        </header>
      </div>

      <div className="container wedding-main">
        <figure className="wedding-photo">
          <div className="wedding-photo__arch">
            {shot ? (
              <img
                src={asset(shot.src)}
                alt={pick(shot.alt)}
                loading="lazy"
                width={1296}
                height={932}
              />
            ) : (
              <Pending />
            )}
          </div>
          {shot && (
            <figcaption>
              <span className="case-kicker">07</span>
              {pick(shot.alt)}
            </figcaption>
          )}
        </figure>

        <div className="wedding-story">
          <section className="wedding-chapter">
            <span className="case-kicker">01</span>
            <h2>{t('project.overview')}</h2>
            <OrPending items={cs.overview} />
          </section>

          <section className="wedding-chapter">
            <span className="case-kicker">02</span>
            <h2>{t('project.goal')}</h2>
            <OrPending items={cs.goal} />
          </section>

          <section className="wedding-chapter">
            <span className="case-kicker">03</span>
            <h2>{t('project.problem')}</h2>
            <OrPending items={cs.problem} />
          </section>

          <section className="wedding-chapter">
            <span className="case-kicker">04</span>
            <h2>{t('project.solution')}</h2>
            <OrPending items={cs.solution} />
          </section>
        </div>
      </div>

      <div className="container wedding-lower">
        <section className="wedding-features">
          <span className="case-kicker">05</span>
          <h2>{t('project.features')}</h2>
          {cs.features.length > 0 ? (
            <ul className="wedding-reasons">
              {cs.features.map((feature, i) => (
                <li key={i}>
                  <span className="wedding-reasons__no" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{pick(feature)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <Pending />
          )}
        </section>

        <aside className="wedding-side">
          <section className="wedding-side__block">
            <span className="case-kicker">06</span>
            <h2>{t('project.technologies')}</h2>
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
          </section>

          <section className="wedding-side__block">
            <span className="case-kicker">08</span>
            <h2>{t('project.challenges')}</h2>
            {cs.challenges.length > 0 ? (
              <div className="wedding-note">
                <Paragraphs items={cs.challenges} />
              </div>
            ) : (
              <Pending />
            )}
          </section>

          <section className="wedding-side__block">
            <span className="case-kicker">09</span>
            <h2>{t('project.links')}</h2>
            <CaseLinks links={project.links} className="case-links" />
          </section>
        </aside>
      </div>
    </div>
  );
}
