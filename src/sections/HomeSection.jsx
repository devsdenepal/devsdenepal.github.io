import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { NavLink } from 'react-router-dom';
import { gsap, ScrollTrigger, SplitText } from '../lib/gsap.js';
import Cursor from '../components/fx/Cursor';
import GradientBackground from '../components/fx/GradientBackground';
import Grain from '../components/fx/Grain';
import Magnetic from '../components/fx/Magnetic';
import ScrollProgress from '../components/fx/ScrollProgress';
import identity from '../data/identity.json';
import achievements from '../data/achievements.json';
import HeroImage from '../assets/img.png';

export default function HomeSection() {
  const nameRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonsRef = useRef(null);
  const statRef = useRef(null);
  const photoRef = useRef(null);

  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Ensure content is visible before JS; only hide after fonts load
    document.fonts.ready.then(() => {
      setReady(true);
    });
    const fallback = setTimeout(() => setReady(true), 1500);
    return () => clearTimeout(fallback);
  }, []);

  useEffect(() => {
    if (!ready) return;

    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // SplitText reveal for name
    const nameEl = nameRef.current;
    if (nameEl && !prefersReduced) {
      const split = new SplitText(nameEl, { type: 'chars' });
      gsap.set(split.chars, { opacity: 0, y: '100%', transformOrigin: '0% 100%' });
      gsap.to(split.chars, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.04,
        ease: 'power3.out',
      });
    }

    // Subtitle and buttons fade up
    if (!prefersReduced) {
      gsap.fromTo(
        [subtitleRef.current, buttonsRef.current],
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          delay: 0.2,
        }
      );
    }

    // Stat row count-up
    const statEls = statRef.current?.querySelectorAll('[data-stat]') || [];
    statEls.forEach((el) => {
      const final = parseInt(el.getAttribute('data-stat')!, 10);
      gsap.fromTo(
        el,
        { innerText: 0 },
        {
          innerText: final,
          duration: 1.5,
          snap: { innerText: 1 },
          ease: 'power2.out',
          scrollTrigger: {
            trigger: statRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );
    });

    // Photo parallax
    const photo = photoRef.current;
    if (photo && !prefersReduced) {
      gsap.to(photo, {
        y: -40,
        ease: 'none',
        scrollTrigger: {
          trigger: photo,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [ready]);

  const featured = achievements.achievements.filter((a) => a.featured);

  const stats = [
    { label: 'Projects shipped', value: 5 },
    { label: 'Years building', value: 4 },
    { label: 'Awards & recognition', value: featured.length },
  ];

  return (
    <>
      <GradientBackground />
      <Grain />
      <ScrollProgress className="bg-accent" />
      <Cursor />

      <section
        id="home"
        className="page-section relative min-h-screen flex items-center justify-center px-6 pt-20"
        style={{ backgroundColor: 'var(--bg)' }}
      >
        <div className="max-w-6xl mx-auto w-full grid items-center gap-10 lg:grid-cols-2">
          <div className="flex flex-col items-start z-10">
            <span className="section-label">Hello, I'm</span>
            <h1
              ref={nameRef}
              id="home-heading"
              className="mb-4 font-bold tracking-tighter"
            >
              {identity.fullName}
            </h1>
            <p
              ref={subtitleRef}
              className="mt-4 text-xl font-medium text-accent"
            >
              {identity.headline}
            </p>
            <p className="mt-4 text-lg leading-relaxed text-text-muted">
              {/* TODO: review this sentence. It should read as "I build [what] for [whom]". */}
              I build AI design tools and OSINT tooling for creatives and researchers.
            </p>
            <div ref={buttonsRef} className="mt-6 flex flex-wrap gap-3">
              <Magnetic>
                <NavLink to="/work" className="btn-primary">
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
              <NavLink to="/contact" className="btn-secondary">
                Contact
              </NavLink>
            </div>
          </div>

          <div className="flex justify-center z-10">
            <div className="relative w-full max-w-[400px]">
              <div className="absolute inset-0 border-[2px] border-accent/30 rounded-full animate-[spin_10s_linear_infinite]" />
              <img
                ref={photoRef}
                src={HeroImage}
                alt={identity.fullName}
                className="w-full h-auto object-contain rounded-2xl relative z-10 shadow-[0_0_40px_rgba(34,197,94,0.15)]"
                width={400}
                height={400}
                loading="lazy"
              />
              <div className="absolute -right-4 -bottom-4 flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1">
                <span className="text-xs font-mono text-accent">OSINT</span>
                <span className="text-xs font-mono text-accent">·</span>
                <span className="text-xs font-mono text-accent">AI</span>
                <span className="text-xs font-mono text-accent">·</span>
                <span className="text-xs font-mono text-accent">SECURITY</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stat row */}
        <div ref={statRef} className="mt-12 flex flex-wrap justify-between items-end w-full border-t border-border pt-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center md:text-left">
              <span data-stat={stat.value} className="text-2xl md:text-3xl font-mono font-bold text-accent">
                0
              </span>
              <p className="text-xs text-text-muted mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Scroll hint */}
        <div className="mt-8 flex items-center gap-2">
          <span className="text-xs font-mono text-text-muted uppercase tracking-wider">Scroll down</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'ease-in-out' }}
            className="w-1 h-3 bg-accent rounded-full"
          />
        </div>
      </section>
    </>
  );
}
