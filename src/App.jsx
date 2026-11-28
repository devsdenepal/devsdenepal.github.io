import React, { useEffect, useRef, Suspense, lazy } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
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

function App() {
  const lenisRef = useRef(null);
  const location = useLocation();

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
      lenisRef.current.scrollTo(0, { duration: 0 });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <NavBar />
        <AnimatePresence mode="wait">
          <Routes location={location}>
            <Route path="/" element={<HomePage />} key="/" />
            <Route path="/work/:slug" element={<Suspense fallback={<div className="page-section p-20 text-center">Loading case study...</div>}><WorkCaseStudy /></Suspense>} key="/work/:slug" />
            <Route path="/writing" element={<WritingSection />} key="/writing" />
            <Route path="/contact" element={<ContactPage />} key="/contact" />

            <Route path="/tech-stack" element={<Navigate to="/about" replace />} />
            <Route path="/organizations" element={<Navigate to="/about" replace />} />
            <Route path="/projects" element={<Navigate to="/work" replace />} />
            <Route path="/publications" element={<Navigate to="/writing" replace />} />
            <Route path="/achievements-events" element={<Navigate to="/about" replace />} />
          </Routes>
        </AnimatePresence>
        <FooterComponent />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App
