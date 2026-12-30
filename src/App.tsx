import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { StoreProvider } from './context/StoreContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';

// Lazy-load secondary routes, interactive demos, and Admin dashboard so "/" loads fast
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const WorkPage = lazy(() =>
  import('./pages/WorkPage').then((m) => ({ default: m.WorkPage }))
);
const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage }))
);
const TemplatesPage = lazy(() =>
  import('./pages/TemplatesPage').then((m) => ({ default: m.TemplatesPage }))
);
const TemplatePreviewPage = lazy(() =>
  import('./pages/TemplatePreviewPage').then((m) => ({ default: m.TemplatePreviewPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const RequestQuotePage = lazy(() =>
  import('./pages/RequestQuotePage').then((m) => ({ default: m.RequestQuotePage }))
);
const AdminPage = lazy(() =>
  import('./pages/AdminPage').then((m) => ({ default: m.AdminPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function PageLoader() {
  return (
    <div
      className="min-h-[60vh] flex items-center justify-center bg-[#0B0B0D] text-xs tracking-[0.2em] uppercase text-[#C8A97E]"
      role="status"
      aria-live="polite"
    >
      Loading...
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <BrowserRouter>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* Standalone interactive preview route without agency header/footer */}
              <Route path="/templates/:slug/preview" element={<TemplatePreviewPage />} />

              {/* Main agency routes sharing consistent Layout */}
              <Route
                path="/"
                element={
                  <Layout>
                    <HomePage />
                  </Layout>
                }
              />
              <Route
                path="/services"
                element={
                  <Layout>
                    <ServicesPage />
                  </Layout>
                }
              />
              <Route
                path="/work"
                element={
                  <Layout>
                    <WorkPage />
                  </Layout>
                }
              />
              <Route
                path="/work/:slug"
                element={
                  <Layout>
                    <ProjectDetailPage />
                  </Layout>
                }
              />
              <Route
                path="/templates"
                element={
                  <Layout>
                    <TemplatesPage />
                  </Layout>
                }
              />
              <Route
                path="/about"
                element={
                  <Layout>
                    <AboutPage />
                  </Layout>
                }
              />
              <Route
                path="/contact"
                element={
                  <Layout>
                    <ContactPage />
                  </Layout>
                }
              />
              <Route
                path="/request-quote"
                element={
                  <Layout>
                    <RequestQuotePage />
                  </Layout>
                }
              />
              <Route path="/admin" element={<AdminPage />} />
              <Route
                path="*"
                element={
                  <Layout>
                    <NotFoundPage />
                  </Layout>
                }
              />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </StoreProvider>
    </MotionConfig>
  );
}
