import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, lazy, Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import Layout from './components/common/Layout';
import Home from './pages/Home';
import { langFromPath } from './utils/locale';
import './i18n';

const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Portfolio = lazy(() => import('./pages/Portfolio'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const Contact = lazy(() => import('./pages/Contact'));
const Start = lazy(() => import('./pages/EidOffer'));
const RefundPolicy = lazy(() => import('./pages/RefundPolicy'));
const Terms = lazy(() => import('./pages/Terms'));
const NotFound = lazy(() => import('./pages/NotFound'));
const SnapchatAds = lazy(() => import('./pages/SnapchatAds'));
const StyleTile = lazy(() => import('./pages/StyleTile'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Keep i18n in sync with the URL: `/ar/...` => Arabic, everything else English.
// The URL is authoritative so each language has stable, indexable pages.
function LangSync() {
  const { i18n } = useTranslation();
  const { pathname } = useLocation();
  useEffect(() => {
    const want = langFromPath(pathname);
    if (i18n.language !== want) i18n.changeLanguage(want);
  }, [pathname, i18n]);
  return null;
}

// Pages that exist in both languages. Rendered once at `/path` (English) and
// once at `/ar/path` (Arabic) so crawlers get a real URL per language.
const LOCALIZED_PAGES = [
  { path: '/', element: <Home /> },
  { path: '/about', element: <About /> },
  { path: '/services', element: <Services /> },
  { path: '/portfolio', element: <Portfolio /> },
  { path: '/blog', element: <Blog /> },
  { path: '/blog/:slug', element: <BlogPost /> },
  { path: '/contact', element: <Contact /> },
  { path: '/start', element: <Start /> },
  { path: '/refund-policy', element: <RefundPolicy /> },
  { path: '/terms', element: <Terms /> },
];

function App() {
  return (
    <Router>
      <ScrollToTop />
      <LangSync />
      <Suspense fallback={<div style={{ minHeight: '60vh' }} aria-hidden="true" />}>
        <Routes>
          {/* Standalone ad landing — no Layout (no nav/footer) */}
          <Route path="/f8x2k9" element={<SnapchatAds />} />
          <Route path="/style-tile" element={<StyleTile />} />

          {/* All other pages render inside Layout, in both languages */}
          <Route path="/*" element={
            <Layout>
              <Routes>
                {LOCALIZED_PAGES.map(({ path, element }) => (
                  <Route key={path} path={path} element={element} />
                ))}
                {LOCALIZED_PAGES.map(({ path, element }) => (
                  <Route
                    key={`ar${path}`}
                    path={path === '/' ? '/ar' : `/ar${path}`}
                    element={element}
                  />
                ))}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Layout>
          } />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
