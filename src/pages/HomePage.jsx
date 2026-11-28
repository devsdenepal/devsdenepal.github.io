import React, { useEffect } from 'react';
import { motion } from 'motion/react'; // eslint-disable-line no-unused-vars
import { useLocation } from 'react-router-dom';
import { ScrollTrigger } from '../lib/gsap.js';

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
  const location = useLocation();

  // Marquee items from achievements
  const marqueeItems = achievements.achievements
    .filter((a) => a.featured)
    .map((a) => a.name);

  // Re-run ScrollTrigger on route change
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [location]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen"
    >
      <GradientBackground />
      <Grain />
      <ScrollProgress className="bg-accent" />
      <Cursor />

      <HomeSection />

      {/* Marquee strip between hero and about */}
      {marqueeItems.length > 0 && (
        <div className="border-y border-border bg-surface-2/50">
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
