import React, { useRef } from 'react';
import { motion } from 'motion/react'; // eslint-disable-line no-unused-vars
import { useGSAP } from '@gsap/react';
import { NavLink } from 'react-router-dom';
import { gsap } from '../lib/gsap.js';
import { scrollTo } from '../lib/smoothScroll.js';
import Magnetic from '../components/fx/Magnetic';
import identity from '../data/identity.json';
import achievements from '../data/achievements.json';
import projects from '../data/projects.json';

export default function HomeSection() {
  const sectionRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonsRef = useRef(null);
  const statRef = useRef(null);

  useGSAP(
    () => {
      const prefersReduced =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReduced) return;

      gsap.from([subtitleRef.current, buttonsRef.current], {
        y: 14,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power3.out',
      });

      const statEls = statRef.current?.querySelectorAll('[data-stat]') || [];
      statEls.forEach((el) => {
        const final = parseInt(el.getAttribute('data-stat') || '0', 10);
        gsap.from(el, {
          innerText: 0,
          duration: 1.1,
          snap: { innerText: 1 },
          ease: 'power2.out',
          scrollTrigger: {
            trigger: statRef.current,
            start: 'top 90%',
            once: true,
          },
          onComplete: () => {
            el.textContent = String(final);
          },
        });
      });
    },
    { scope: sectionRef }
  );

  const featuredAchievements = achievements.achievements.filter((a) => a.featured);
  const nameWords = identity.fullName.trim().split(/\s+/);

  const stats = [
    { label: 'Public projects', value: projects.projects.length },
    { label: 'Years building', value: 4 },
    { label: 'Featured recognition', value: featuredAchievements.length },
  ];

  const handleAnchorClick = (hash, e) => {
    e.preventDefault();
    window.history.replaceState(null, '', `/${hash}`);
    scrollTo(hash, { immediate: false });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="page-section relative flex min-h-[calc(100vh-73px)] flex-col justify-between pt-12 md:pt-16"
      style={{ backgroundColor: 'var(--color-bg)' }}
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col items-start lg:col-span-7">
            <h1
              id="home-heading"
              className="mb-4 flex flex-wrap gap-x-[0.26em] font-bold tracking-tight"
              style={{
                fontSize: 'clamp(2.65rem, 6.2vw, 5.25rem)',
                lineHeight: 1.02,
              }}
            >
              {nameWords.map((word, idx) => (
                <span key={idx} className="inline-block whitespace-nowrap">
                  {word}
                </span>
              ))}
            </h1>
            <p ref={subtitleRef} className="mt-3 text-xl font-medium text-accent">
              {identity.headline}
            </p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-text-muted">
              {identity.bio}
            </p>
            <div ref={buttonsRef} className="mt-7 flex flex-wrap gap-3">
              <Magnetic>
                <NavLink
                  to="/#work"
                  onClick={(e) => handleAnchorClick('#work', e)}
                  className="btn-primary"
                >
                  View work
                </NavLink>
              </Magnetic>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Resume
              </a>
              <NavLink
                to="/#contact"
                onClick={(e) => handleAnchorClick('#contact', e)}
                className="btn-secondary"
              >
                Contact
              </NavLink>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="w-full max-w-[360px] overflow-hidden rounded-2xl border border-border bg-surface">
              <img
                src="/assets/img.png"
                alt={identity.fullName}
                className="aspect-square w-full object-cover"
                width={360}
                height={360}
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>

        {/* Stat row - strictly below hero text and photo */}
        <div
          ref={statRef}
          className="mt-12 flex w-full flex-wrap items-end justify-between gap-6 border-t border-border pt-8"
        >
          {stats.map((stat, i) => (
            <div key={i} className="text-left">
              <span
                data-stat={stat.value}
                className="font-mono text-2xl font-bold text-accent md:text-3xl"
              >
                {stat.value}
              </span>
              <p className="mt-1 text-xs text-text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className="mt-10 flex items-center justify-center px-6">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs uppercase tracking-wider text-text-muted">
            Scroll down
          </span>
          <motion.div
            aria-hidden="true"
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="h-3 w-1 rounded-full bg-accent"
          />
        </div>
      </div>
    </section>
  );
}
