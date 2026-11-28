import React, { useEffect, useRef, Suspense, lazy } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  NavLink,
  useLocation,
} from 'react-router-dom';
import { ScrollTrigger } from './lib/gsap.js';
import { initSmoothScroll, destroySmoothScroll, getLenis } from './lib/smoothScroll.js';
import { useDocumentMeta } from './lib/useDocumentMeta.js';
import './styles/index.css';

// Pages
import HomePage from './pages/HomePage';
const WorkCaseStudy = lazy(() => import('./pages/WorkCaseStudy'));

// Sections
import WritingSection from './sections/WritingSection';

// Components
import NavBar from './components/Navbar';
import FooterComponent from './components/Footer';
import SkipLink from './components/SkipLink';

function NotFoundPage() {
  useDocumentMeta(
    'Page not found - Dev Gautam Kumar',
    'The requested page could not be found on devsdenepal.xyz.',
    { robots: 'noindex, nofollow' }
  );

  return (
    <section className="page-section mx-auto max-w-4xl px-6">
      <h1 className="mb-4 text-3xl font-bold">Page not found</h1>
      <p className="mb-6 text-base text-text-muted">
        The page you requested does not exist.
      </p>
      <NavLink to="/" className="btn-primary">
        Back to home
      </NavLink>
    </section>
  );
}

function AppContent() {
  const location = useLocation();
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = initSmoothScroll();
    lenisRef.current = lenis;

    const handleLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', handleLoad);

    return () => {
      window.removeEventListener('load', handleLoad);
      destroySmoothScroll();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  // Scroll to top or target hash on route change, then refresh ScrollTrigger
  useEffect(() => {
    const lenis = getLenis() || lenisRef.current;

    if (location.hash) {
      const targetId = location.hash.slice(1);
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          if (lenis) {
            lenis.scrollTo(el, { offset: -80, immediate: true });
          } else {
            el.scrollIntoView({ behavior: 'auto', block: 'start' });
          }
        }
        ScrollTrigger.refresh();
      }, 60);
      return () => clearTimeout(timer);
    }

    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }

    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 80);
    return () => clearTimeout(timer);
  }, [location.pathname, location.hash]);

  return (
    <>
      <SkipLink />
      <NavBar />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route
              path="/work/:slug"
              element={
                <Suspense
                  fallback={
                    <div className="page-section mx-auto max-w-4xl px-6 text-text-muted">
                      Loading case study...
                    </div>
                  }
                >
                  <WorkCaseStudy />
                </Suspense>
              }
            />
            <Route path="/writing" element={<WritingSection isPage />} />

            {/* Legacy redirects */}
            <Route path="/about" element={<Navigate to="/#about" replace />} />
            <Route path="/work" element={<Navigate to="/#work" replace />} />
            <Route path="/projects" element={<Navigate to="/#work" replace />} />
            <Route path="/contact" element={<Navigate to="/#contact" replace />} />
            <Route path="/tech-stack" element={<Navigate to="/#skills" replace />} />
            <Route path="/organizations" element={<Navigate to="/#experience" replace />} />
            <Route path="/achievements-events" element={<Navigate to="/#experience" replace />} />
            <Route path="/publications" element={<Navigate to="/writing" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AnimatePresence>
      </main>
      <FooterComponent />
    </>
  );
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
