import { Check } from 'lucide-react';
import type { Project } from '../../data/types';
import { Pending } from '../../components/Pending';
import { useLang } from '../../hooks/useLang';
import { asset } from '../../lib/assets';
import { CaseLinks, LinkKindIcon, OrPending, Paragraphs } from './parts';

/**
 * skyV — case study laid out like a release / module sheet:
 * a desktop window hero, then numbered engineering blocks with a stack rail.
 */
export function SkyvCase({ project }: { project: Project }) {
  const { t, pick } = useLang();
  const cs = project.caseStudy;
  const shot = cs.screenshots[0];
  const status = project.status === 'wip' ? t('work.status.wip') : t('work.status.live');

  return (
    <div className="sky">
      <div className="container sky-hero">
        <div className="sky-hero__copy">
          <span className="case-kicker">
            <span>01</span> {pick(project.kind)} · {project.year}
          </span>
          <h1 className="sky-hero__title">
            {project.name}
            <span aria-hidden="true">_</span>
          </h1>
          <p className="sky-hero__summary">{pick(project.summary)}</p>

          <div className="case-actions">
            {project.links.map((link) => (
              <a
                key={link.url}
                className={`btn ${link.kind === 'download' ? 'btn--primary' : 'btn--ghost'}`}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkKindIcon kind={link.kind} />
                {pick(link.label)}
              </a>
            ))}
          </div>

          {project.tags.length > 0 && (
            <div className="case-tags">
              {project.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="sky-hero__visual">
          <div className="sky-window">
            <div className="sky-window__bar">
              <span className="sky-window__dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="sky-window__title">skyV.exe</span>
              <span className="sky-window__tag">Windows</span>
            </div>
            {shot ? (
              <div className="sky-window__screen">
                <img src={asset(shot.src)} alt={pick(shot.alt)} width={1200} height={750} />
              </div>
            ) : (
              <div className="sky-window__screen sky-window__screen--empty">
                <Pending />
              </div>
            )}
            <div className="sky-window__foot">
              <span>
                <span className="dot" aria-hidden="true" />
                {status}
              </span>
              <span>{project.year}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container sky-layout">
        <div className="sky-main">
          <section className="sky-block">
            <header className="case-block__head">
              <span className="case-kicker">01</span>
              <h2>{t('project.problem')}</h2>
            </header>
            <div className="sky-prose">
              <OrPending items={cs.problem} />
            </div>
            <div className="sky-callout">
              <span className="micro-label">{t('project.goal')}</span>
              <OrPending items={cs.goal} />
            </div>
          </section>

          <section className="sky-block">
            <header className="case-block__head">
              <span className="case-kicker">02</span>
              <h2>{t('project.solution')}</h2>
            </header>
            <div className="sky-prose">
              <OrPending items={cs.solution} />
            </div>
          </section>

          <section className="sky-block">
            <header className="case-block__head">
              <span className="case-kicker">03</span>
              <h2>{t('project.features')}</h2>
            </header>
            {cs.features.length > 0 ? (
              <ul className="sky-checks">
                {cs.features.map((feature, i) => (
                  <li key={i}>
                    <span className="sky-checks__box" aria-hidden="true">
                      <Check />
                    </span>
                    {pick(feature)}
                  </li>
                ))}
              </ul>
            ) : (
              <Pending />
            )}
          </section>

          <section className="sky-block">
            <header className="case-block__head">
              <span className="case-kicker">04</span>
              <h2>{t('project.overview')}</h2>
            </header>
            <div className="sky-prose">
              <OrPending items={cs.overview} />
            </div>
          </section>

          <section className="sky-block">
            <header className="case-block__head">
              <span className="case-kicker">05</span>
              <h2>{t('project.challenges')}</h2>
            </header>
            {cs.challenges.length > 0 ? (
              <div className="sky-prose">
                <Paragraphs items={cs.challenges} />
              </div>
            ) : (
              <Pending />
            )}
          </section>
        </div>

        <aside className="sky-aside">
          <div className="sky-card">
            <span className="micro-label">{t('project.technologies')}</span>
            {cs.technologies.length > 0 ? (
              <ol className="sky-specs">
                {cs.technologies.map((tech, i) => (
                  <li key={tech}>
                    <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    <strong>{tech}</strong>
                  </li>
                ))}
              </ol>
            ) : (
              <Pending />
            )}
          </div>

          <div className="sky-card">
            <span className="micro-label">{t('project.links')}</span>
            <CaseLinks links={project.links} className="case-links" />
          </div>

          <div className="sky-card sky-card--screens">
            <span className="micro-label">{t('project.screenshots')}</span>
            {shot ? (
              <figure className="sky-mini">
                <img src={asset(shot.src)} alt={pick(shot.alt)} loading="lazy" width={1200} height={750} />
                <figcaption>{pick(shot.alt)}</figcaption>
              </figure>
            ) : (
              <Pending />
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
