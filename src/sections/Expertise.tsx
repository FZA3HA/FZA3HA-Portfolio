import { Code2, Layers, Wrench } from 'lucide-react';
import { site } from '../data/site';
import { Reveal } from '../components/Reveal';
import { useLang } from '../hooks/useLang';

const icons = [Code2, Layers, Wrench];

export function Expertise() {
  const { t, pick } = useLang();

  return (
    <section className="section expertise" id="expertise" aria-labelledby="expertise-title">
      <div className="container">
        <Reveal>
          <div className="expertise__head-row">
            <div className="expertise__head">
              <div className="section-meta">
                <span className="section-meta__index">03</span>
                <span className="section-meta__label">{t('expertise.eyebrow')}</span>
                <span className="section-meta__rule" aria-hidden="true" />
              </div>
              <h2 className="section-title" id="expertise-title">
                {t('expertise.title')}
              </h2>
            </div>
            <p className="section-lead">{t('expertise.lead')}</p>
          </div>
        </Reveal>

        <div className="stack-board">
          {site.skills.map((group, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={group.group.en} delay={Math.min(i * 0.06, 0.18)}>
                <div className="stack-row">
                  <div className="stack-row__head">
                    <span className="stack-row__no" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <Icon aria-hidden="true" />
                    <h3>{pick(group.group)}</h3>
                  </div>
                  <ul className="stack-row__items">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
