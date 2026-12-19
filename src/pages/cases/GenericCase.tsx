import type { ReactNode } from 'react';
import type { Project } from '../../data/types';
import { Pending } from '../../components/Pending';
import { useLang } from '../../hooks/useLang';
import { asset } from '../../lib/assets';
import { CaseLinks, FeatureList, LinkKindIcon, OrPending } from './parts';

/**
 * Fallback layout for any project that does not have a dedicated case
 * study yet (for example a project added later through the data file).
 * Every section still renders from real data or shows a pending block.
 */
export function GenericCase({ project }: { project: Project }) {
  const { t, pick } = useLang();
  const cs = project.caseStudy;

  const sections: { no: string; label: string; body: ReactNode }[] = [
    { no: '01', label: t('project.overview'), body: <OrPending items={cs.overview} /> },
    { no: '02', label: t('project.goal'), body: <OrPending items={cs.goal} /> },
    { no: '03', label: t('project.problem'), body: <OrPending items={cs.problem} /> },
    { no: '04', label: t('project.solution'), body: <OrPending items={cs.solution} /> },
    { no: '05', label: t('project.features'), body: <FeatureList items={cs.features} className="generic-list" /> },
    {
      no: '06',
      label: t('project.technologies'),
      body:
        cs.technologies.length > 0 ? (
          <div className="case-tags">
            {cs.technologies.map((tech) => (
              <span className="tag" key={tech}>
                {tech}
              </span>
            ))}
          </div>
        ) : (
          <Pending />
        ),
    },
    {
      no: '07',
      label: t('project.screenshots'),
      body:
        cs.screenshots.length > 0 ? (
          <div className="generic-shots">
            {cs.screenshots.map((shot) => (
              <figure key={shot.src}>
                <img src={asset(shot.src)} alt={pick(shot.alt)} loading="lazy" width={1200} height={750} />
                <figcaption>{pick(shot.alt)}</figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <Pending />
        ),
    },
    { no: '08', label: t('project.challenges'), body: <OrPending items={cs.challenges} /> },
    { no: '09', label: t('project.links'), body: <CaseLinks links={project.links} className="case-links" /> },
  ];

  return (
    <div className="generic">
      <div className="container generic-hero">
        <span className="case-kicker">
          <span>CASE</span> {pick(project.kind)} · {project.year}
        </span>
        <h1>{project.name}</h1>
        <p className="generic-hero__summary">{pick(project.summary)}</p>

        {project.tags.length > 0 && (
          <div className="case-tags">
            {project.tags.map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        )}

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

      {project.image && (
        <div className="container">
          <div className="generic-cover">
            <img src={asset(project.image)} alt={project.name} width={1200} height={750} />
          </div>
        </div>
      )}

      <div className="container generic-body">
        {sections.map((section) => (
          <section className="generic-block" key={section.no}>
            <header className="case-block__head">
              <span className="case-kicker">{section.no}</span>
              <h2>{section.label}</h2>
            </header>
            <div className="generic-block__body">{section.body}</div>
          </section>
        ))}
      </div>
    </div>
  );
}
