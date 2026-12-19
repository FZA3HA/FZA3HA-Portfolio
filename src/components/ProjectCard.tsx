import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../data/types';
import { useLang } from '../hooks/useLang';
import { asset } from '../lib/assets';
import { projectFrame } from '../lib/projectStyle';
import { projectPath } from '../lib/routes';

/** Miniature device/browser frames: one distinct frame per project kind. */
function ProjectFrame({ project }: { project: Project }) {
  const kind = projectFrame(project.slug, project.category);
  const shots = project.caseStudy.screenshots;
  const main = project.image || shots[0]?.src || '';
  if (!main) return null;

  if (kind === 'phone') {
    return (
      <div className="frame frame--phone" aria-hidden="true">
        <div className="frame__screen">
          <img src={asset(main)} alt="" loading="lazy" width={300} height={600} />
        </div>
      </div>
    );
  }

  if (kind === 'dual') {
    const front = shots[0]?.src ?? main;
    const back = shots[1]?.src ?? main;
    return (
      <div className="frame frame--dual" aria-hidden="true">
        <div className="frame__win frame__win--back">
          <div className="frame__bar">
            <span className="frame__dots">
              <i />
              <i />
              <i />
            </span>
          </div>
          <div className="frame__screen">
            <img src={asset(back)} alt="" loading="lazy" width={640} height={400} />
          </div>
        </div>
        <div className="frame__win frame__win--front">
          <div className="frame__bar">
            <span className="frame__dots">
              <i />
              <i />
              <i />
            </span>
            <span className="frame__title">FZA3HA Imsakiyah</span>
          </div>
          <div className="frame__screen">
            <img src={asset(front)} alt="" loading="lazy" width={640} height={400} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`frame frame--${kind}`} aria-hidden="true">
      <div className="frame__bar">
        <span className="frame__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="frame__title">
          {kind === 'app' ? `${project.name}.exe` : project.slug}
        </span>
      </div>
      <div className="frame__screen">
        <img src={asset(main)} alt="" loading="lazy" width={640} height={400} />
      </div>
    </div>
  );
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { lang, t, pick } = useLang();

  return (
    <Link
      to={projectPath(lang, project.slug)}
      className="project-row"
    >
      <span className="project-row__index" aria-hidden="true">
        {String(index).padStart(2, '0')}
      </span>

      <div className="project-row__body">
        <div className="project-row__meta">
          <span>{pick(project.kind)}</span>
          {project.year && <span>{project.year}</span>}
          <span
            className={`project-row__status${project.status === 'wip' ? ' project-row__status--wip' : ''}`}
          >
            <span className="dot" aria-hidden="true" />
            {project.status === 'wip' ? t('work.status.wip') : t('work.status.live')}
          </span>
        </div>

        <h3 className="project-row__title">{project.name}</h3>
        <p className="project-row__summary">{pick(project.summary)}</p>

        {project.tags.length > 0 && (
          <div className="project-row__tags">
            {project.tags.map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        )}

        <span className="project-row__cta">
          {t('work.caseStudy')}
          <span className="project-row__arrow" aria-hidden="true">
            <ArrowUpRight />
          </span>
        </span>
      </div>

      <div className="project-row__visual">
        <ProjectFrame project={project} />
      </div>
    </Link>
  );
}
