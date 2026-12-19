import type { Project } from '../../data/types';
import { Pending } from '../../components/Pending';
import { useLang } from '../../hooks/useLang';
import { asset } from '../../lib/assets';
import { CaseLinks, FeatureList, LinkKindIcon, OrPending } from './parts';

/**
 * ONE DENTAL LABORATORY — a clinical "chart" on a bone-paper sheet.
 * A simple business site gets a calm, structured, legible report:
 * side index + numbered entries, with missing sections clearly marked.
 */
export function DentalCase({ project }: { project: Project }) {
  const { t, pick } = useLang();
  const cs = project.caseStudy;
  const logo = cs.screenshots[1];

  const index = [
    { no: '01', id: 'd-overview', label: t('project.overview'), ready: cs.overview.length > 0 },
    { no: '02', id: 'd-goal', label: t('project.goal'), ready: cs.goal.length > 0 },
    { no: '03', id: 'd-problem', label: t('project.problem'), ready: cs.problem.length > 0 },
    { no: '04', id: 'd-solution', label: t('project.solution'), ready: cs.solution.length > 0 },
    { no: '05', id: 'd-features', label: t('project.features'), ready: cs.features.length > 0 },
    { no: '06', id: 'd-tech', label: t('project.technologies'), ready: cs.technologies.length > 0 },
    { no: '07', id: 'd-shots', label: t('project.screenshots'), ready: cs.screenshots.length > 0 },
    { no: '08', id: 'd-challenges', label: t('project.challenges'), ready: cs.challenges.length > 0 },
    { no: '09', id: 'd-links', label: t('project.links'), ready: project.links.length > 0 },
  ];

  return (
    <div className="dental">
      <div className="container">
        <header className="dental-hero">
          {logo && (
            <div className="dental-hero__logo">
              <img src={asset(logo.src)} alt={pick(logo.alt)} width={480} height={300} />
            </div>
          )}
          <span className="case-kicker">
            <span>02</span> {pick(project.kind)} · {project.year}
          </span>
          <h1 className="dental-hero__title">{project.name}</h1>
          <p className="dental-hero__summary">{pick(project.summary)}</p>
          <div className="case-actions">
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

      <div className="container">
        <div className="dental-sheet">
          <aside className="dental-sheet__side">
            <span className="dental-sheet__title">
              <span aria-hidden="true">02</span> {t('work.caseStudy')}
            </span>
            <ol className="dental-index">
              {index.map((entry) => (
                <li key={entry.id}>
                  <a href={`#${entry.id}`} data-state={entry.ready ? 'ready' : 'pending'}>
                    <span className="dental-index__no" aria-hidden="true">
                      {entry.no}
                    </span>
                    {entry.label}
                    <i aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ol>
            {project.tags.length > 0 && (
              <div className="dental-sheet__tags">
                {project.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </aside>

          <div className="dental-sheet__body">
            <section className="dental-entry" id="d-overview">
              <div className="dental-entry__head">
                <span aria-hidden="true">01</span>
                <h2>{t('project.overview')}</h2>
              </div>
              <div className="dental-entry__body">
                <OrPending items={cs.overview} />
              </div>
            </section>

            <section className="dental-entry" id="d-goal">
              <div className="dental-entry__head">
                <span aria-hidden="true">02</span>
                <h2>{t('project.goal')}</h2>
              </div>
              <div className="dental-entry__body">
                <OrPending items={cs.goal} />
              </div>
            </section>

            <section className="dental-entry" id="d-problem">
              <div className="dental-entry__head">
                <span aria-hidden="true">03</span>
                <h2>{t('project.problem')}</h2>
              </div>
              <div className="dental-entry__body">
                <OrPending items={cs.problem} />
              </div>
            </section>

            <section className="dental-entry" id="d-solution">
              <div className="dental-entry__head">
                <span aria-hidden="true">04</span>
                <h2>{t('project.solution')}</h2>
              </div>
              <div className="dental-entry__body">
                <OrPending items={cs.solution} />
              </div>
            </section>

            <section className="dental-entry" id="d-features">
              <div className="dental-entry__head">
                <span aria-hidden="true">05</span>
                <h2>{t('project.features')}</h2>
              </div>
              <div className="dental-entry__body">
                <FeatureList items={cs.features} className="dental-features" />
              </div>
            </section>

            <section className="dental-entry" id="d-tech">
              <div className="dental-entry__head">
                <span aria-hidden="true">06</span>
                <h2>{t('project.technologies')}</h2>
              </div>
              <div className="dental-entry__body">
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
            </section>

            <section className="dental-entry" id="d-shots">
              <div className="dental-entry__head">
                <span aria-hidden="true">07</span>
                <h2>{t('project.screenshots')}</h2>
              </div>
              <div className="dental-entry__body">
                {cs.screenshots.length > 0 ? (
                  <div className="dental-browser">
                    <div className="dental-browser__bar">
                      <span className="dental-browser__dots" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                      </span>
                      <span className="dental-browser__url">one-dental-lab</span>
                    </div>
                    {cs.screenshots.map((shot) => (
                      <figure className="dental-browser__shot" key={shot.src}>
                        <img
                          src={asset(shot.src)}
                          alt={pick(shot.alt)}
                          loading="lazy"
                          width={1200}
                          height={750}
                        />
                        <figcaption>{pick(shot.alt)}</figcaption>
                      </figure>
                    ))}
                  </div>
                ) : (
                  <Pending />
                )}
              </div>
            </section>

            <section className="dental-entry" id="d-challenges">
              <div className="dental-entry__head">
                <span aria-hidden="true">08</span>
                <h2>{t('project.challenges')}</h2>
              </div>
              <div className="dental-entry__body">
                <OrPending items={cs.challenges} />
              </div>
            </section>

            <section className="dental-entry" id="d-links">
              <div className="dental-entry__head">
                <span aria-hidden="true">09</span>
                <h2>{t('project.links')}</h2>
              </div>
              <div className="dental-entry__body">
                <CaseLinks links={project.links} className="case-links" />
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
