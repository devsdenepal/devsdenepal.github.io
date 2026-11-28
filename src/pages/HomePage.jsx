import React, { useEffect } from 'react';
import { motion } from 'motion/react'; // eslint-disable-line no-unused-vars
import { ScrollTrigger } from '../lib/gsap.js';
import { useDocumentMeta } from '../lib/useDocumentMeta.js';

// Sections
import HomeSection from '../sections/HomeSection';
import AboutSection from '../sections/AboutSection';
import SkillsSection from '../sections/SkillsSection';
import FocusSection from '../sections/FocusSection';
import WorkSection from '../sections/WorkSection';
import ExperienceSection from '../sections/ExperienceSection';
import WritingSection from '../sections/WritingSection';
import ContactSection from '../sections/ContactSection';

// FX
import Marquee from '../components/fx/Marquee';
import GradientBackground from '../components/fx/GradientBackground';
import Grain from '../components/fx/Grain';
import ScrollProgress from '../components/fx/ScrollProgress';
import Cursor from '../components/fx/Cursor';
import achievements from '../data/achievements.json';

export default function HomePage() {
  useDocumentMeta(
    'Dev Gautam Kumar | Software Developer | OSINT | Applied AI',
    'Dev Gautam Kumar works in software development, OSINT, and applied AI. Public GitHub projects and technical writing are listed on this site.',
    {
      canonicalPath: '/',
      ogType: 'website',
      robots: 'index, follow',
    }
  );

  const marqueeItems = achievements.achievements
    .filter((a) => a.featured)
    .map((a) => a.name);

  useEffect(() => {
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="min-h-screen"
    >
      <GradientBackground />
      <Grain />
      <ScrollProgress className="bg-accent" />
      <Cursor />

      <HomeSection />

      {marqueeItems.length > 0 && (
        <div className="border-y border-border bg-surface-2/60">
          <Marquee items={marqueeItems} />
        </div>
      )}

      <AboutSection />
      <SkillsSection />
      <FocusSection />
      <WorkSection />
      <ExperienceSection />
      <WritingSection />
      <ContactSection />
    </motion.div>
  );
}
