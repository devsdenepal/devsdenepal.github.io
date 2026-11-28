import React, { useEffect, useRef } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ScrollTrigger } from './lib/gsap.js';
import { initSmoothScroll, destroySmoothScroll, scrollTo } from './lib/smoothScroll.js';
import './styles/index.css'

// Sections
import HomeSection from './sections/HomeSection';
import AboutSection from './sections/AboutSection';
import SkillsSection from './sections/SkillsSection';
import FocusSection from './sections/FocusSection';
import WorkSection from './sections/WorkSection';
import ExperienceSection from './sections/ExperienceSection';
import WritingSection from './sections/WritingSection';
import ContactSection from './sections/ContactSection';

// Pages
import WorkCaseStudy from './pages/WorkCaseStudy';
import PublicationsPage from './pages/Publications';
import ContactPage from './pages/Contact';

// Components
import NavBar from './components/Navbar';
import FooterComponent from './components/Footer';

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

  const handleScrollTo = (path) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(path, { offset: -80 });
    } else {
      scrollTo(path, { offset: -80 });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <NavBar onScrollTo={handleScrollTo} />
        <Routes>
          <Route path="/" element={<HomeSection />} />
          <Route path="/about" element={<AboutSection />} />
          <Route path="/work" element={<WorkSection />} />
          <Route path="/work/:slug" element={<WorkCaseStudy />} />
          <Route path="/writing" element={<WritingSection />} />
          <Route path="/contact" element={<ContactPage />} />

          <Route path="/tech-stack" element={<Navigate to="/about" replace />} />
          <Route path="/organizations" element={<Navigate to="/about" replace />} />
          <Route path="/projects" element={<Navigate to="/work" replace />} />
          <Route path="/publications" element={<Navigate to="/writing" replace />} />
          <Route path="/achievements-events" element={<Navigate to="/about" replace />} />
        </Routes>
        <FooterComponent />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App
