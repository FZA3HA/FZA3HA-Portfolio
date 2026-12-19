import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LangProvider } from './hooks/useLang';
import { ScrollManager } from './components/ScrollManager';
import { SiteLayout } from './layouts/SiteLayout';
import { Home } from './pages/Home';
import { ProjectPage } from './pages/ProjectPage';
import { NotFound } from './pages/NotFound';

// GitHub Pages serves the app from a sub-path; React Router needs
// the same basename Vite uses, without the trailing slash.
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

export default function App() {
  return (
    <BrowserRouter basename={basename}>
      <LangProvider>
        <ScrollManager />
        <Routes>
          <Route element={<SiteLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/en" element={<Home />} />
            <Route path="/projects/:slug" element={<ProjectPage />} />
            <Route path="/en/projects/:slug" element={<ProjectPage />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </LangProvider>
    </BrowserRouter>
  );
}
