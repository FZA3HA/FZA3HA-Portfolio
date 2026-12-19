import { Outlet } from 'react-router-dom';
import { Background } from '../components/Background';
import { Footer } from '../components/Footer';
import { Intro } from '../components/Intro';
import { Nav } from '../components/Nav';
import { useLang } from '../hooks/useLang';

export function SiteLayout() {
  const { t } = useLang();

  return (
    <>
      <a className="skip-link" href="#main">
        {t('a11y.skip')}
      </a>
      <Background />
      <Intro />
      <Nav />
      <div className="page">
        <main id="main">
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  );
}
