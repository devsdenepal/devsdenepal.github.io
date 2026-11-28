import React, { useEffect, useRef, Suspense, lazy } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ScrollTrigger } from './lib/gsap.js';
import { initSmoothScroll, destroySmoothScroll } from './lib/smoothScroll.js';
import './styles/index.css'

// Pages
import HomePage from './pages/HomePage';
const WorkCaseStudy = lazy(() => import('./pages/WorkCaseStudy'));
import ContactPage from './pages/Contact';

// Sections
import WritingSection from './sections/WritingSection';

// Components
import NavBar from './components/Navbar';
import FooterComponent from './components/Footer';

const RedirectToHash = ({ to }) => {
  const location = useLocation();
  const hash = location.hash;

  useEffect(() => {
    window.location.href = `/${to}${hash}`;
  }, [to, hash]);

  return null;
};

const RouterRoutes = () => {
  const location = useLocation();

  return (
    <Routes location={location} key={location.pathname}>
      <Route path="/" element={<HomePage />} />
      <Route path="/work/:slug" element={<Suspense fallback={<div className="page-section p-20 text-center">Loading case study...</div>}><WorkCaseStudy /></Suspense>} />
      <Route path="/writing" element={<WritingSection />} />
      <Route path="/contact" element={<ContactPage />} />

      <Route path="/about" element={<RedirectToHash to="#about" />} />
      <Route path="/work" element={<RedirectToHash to="#work" />} />
      <Route path="/projects" element={<RedirectToHash to="#work" />} />
      <Route path="/contact" element={<RedirectToHash to="#contact" />} />
      <Route path="/tech-stack" element={<RedirectToHash to="#skills" />} />
      <Route path="/organizations" element={<RedirectToHash to="#experience" />} />
      <Route path="/achievements-events" element={<RedirectToHash to="#experience" />} />
      <Route path="/publications" element={<Navigate to="/writing" replace />} />
    </Routes>
  );
};

function App() {
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = initSmoothScroll();
    lenisRef.current = lenis;

    return () => {
      destroySmoothScroll();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  // Reset scroll to top on route change
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <NavBar />
        <AnimatePresence mode="wait">
          <RouterRoutes />
        </AnimatePresence>
        <FooterComponent />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App
