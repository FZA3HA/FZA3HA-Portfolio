import { projects } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/Reveal';
import { useLang } from '../hooks/useLang';

const count = String(projects.length).padStart(2, '0');

export function Work() {
  const { t } = useLang();

  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="container">
        <Reveal>
          <div className="work__head">
            <div>
              <div className="section-meta">
                <span className="section-meta__index">02</span>
                <span className="section-meta__label">{t('work.eyebrow')}</span>
                <span className="section-meta__rule" aria-hidden="true" />
              </div>
              <h2 className="section-title" id="work-title">
                {t('work.title')}
              </h2>
              <p className="section-lead">{t('work.lead')}</p>
            </div>
            <div className="work__count" aria-hidden="true">
              <span className="work__count-num">{count}</span>
              <span className="work__count-label">{t('work.count')}</span>
            </div>
          </div>
        </Reveal>

        <ol className="project-list">
          {projects.map((project, i) => (
            <li key={project.slug}>
              <Reveal delay={Math.min(i * 0.05, 0.2)}>
                <ProjectCard project={project} index={i + 1} />
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
