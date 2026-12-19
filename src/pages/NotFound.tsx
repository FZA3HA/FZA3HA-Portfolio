import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Seo } from '../components/Seo';
import { useLang } from '../hooks/useLang';
import { asset } from '../lib/assets';
import { homePath } from '../lib/routes';

export function NotFound() {
  const { lang, t } = useLang();

  return (
    <>
      <Seo title="404 | FZA3HA" description={t('notFound.body')} />
      <section className="notfound">
        <div className="container notfound__inner">
          <div className="notfound__mark">
            <img src={asset('/logo/emblem.webp')} alt="" width={88} height={88} />
          </div>
          <span className="micro-label">{t('notFound.eyebrow')}</span>
          <span className="notfound__code" aria-hidden="true">
            404
          </span>
          <h1>{t('notFound.title')}</h1>
          <p>{t('notFound.body')}</p>
          <Link className="btn btn--primary" to={homePath(lang)}>
            <ArrowLeft className="flip-rtl" aria-hidden="true" />
            {t('notFound.cta')}
          </Link>
        </div>
      </section>
    </>
  );
}
