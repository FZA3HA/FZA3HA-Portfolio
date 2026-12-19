import type { ComponentType } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getNeighbourProjects, getProject } from '../data/projects';
import type { Project } from '../data/types';
import { Seo } from '../components/Seo';
import { useLang } from '../hooks/useLang';
import { homePath, projectPath } from '../lib/routes';
import { NotFound } from './NotFound';
import { SkyvCase } from './cases/SkyvCase';
import { DentalCase } from './cases/DentalCase';
import { WeddingCase } from './cases/WeddingCase';
import { ImsakiyahCase } from './cases/ImsakiyahCase';
import { GenericCase } from './cases/GenericCase';

/** Dedicated layouts per project; anything new falls back to GenericCase. */
const caseViews: Record<string, ComponentType<{ project: Project }>> = {
  skyv: SkyvCase,
  'one-dental-lab': DentalCase,
  'wedding-invitation': WeddingCase,
  imsakiyah: ImsakiyahCase,
};

function ProjectNavLink({ project, direction }: { project: Project; direction: 'prev' | 'next' }) {
  const { lang, t, pick } = useLang();
  return (
    <Link
      to={projectPath(lang, project.slug)}
      className={`project-nav__link project-nav__link--${direction}`}
    >
      <span className="project-nav__label">
        {direction === 'prev' ? <ArrowLeft aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
        {direction === 'prev' ? t('project.prev') : t('project.next')}
      </span>
      <span className="project-nav__name">{project.name}</span>
      <span className="project-nav__kind">{pick(project.kind)}</span>
    </Link>
  );
}

export function ProjectPage() {
  const { slug } = useParams();
  const { lang, t, pick } = useLang();
  const project = getProject(slug);

  if (!project) return <NotFound />;

  const CaseView = caseViews[project.slug] ?? GenericCase;
  const { prev, next } = getNeighbourProjects(project.slug);

  return (
    <article className={`case-page case-page--${project.slug}`}>
      <Seo title={`${project.name} | FZA3HA`} description={pick(project.summary)} />

      <div className="container">
        <Link className="project-back" to={`${homePath(lang)}#work`}>
          <ArrowLeft aria-hidden="true" />
          {t('project.back')}
        </Link>
      </div>

      <CaseView project={project} />

      {(prev || next) && (
        <div className="container">
          <nav className="project-nav" aria-label={t('work.eyebrow')}>
            {prev ? <ProjectNavLink project={prev} direction="prev" /> : <span />}
            {next ? <ProjectNavLink project={next} direction="next" /> : <span />}
          </nav>
        </div>
      )}
    </article>
  );
}
