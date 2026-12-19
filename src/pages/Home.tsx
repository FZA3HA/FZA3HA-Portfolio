import { Seo } from '../components/Seo';
import { Instrument } from '../sections/Instrument';
import { About } from '../sections/About';
import { Work } from '../sections/Work';
import { Expertise } from '../sections/Expertise';
import { Contact } from '../sections/Contact';
import { useLang } from '../hooks/useLang';

export function Home() {
  const { t } = useLang();

  return (
    <>
      <Seo title={t('meta.title')} description={t('meta.desc')} />
      <Instrument />
      <About />
      <Work />
      <Expertise />
      <Contact />
    </>
  );
}
