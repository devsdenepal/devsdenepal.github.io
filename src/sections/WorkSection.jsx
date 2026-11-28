import React, { useState, useRef, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'motion/react'; // eslint-disable-line no-unused-vars
import projects from '../data/projects.json';
import { gsap, ScrollTrigger } from '../lib/gsap.js';

export default function WorkSection() {
  const [filter, setFilter] = useState('all');
  const featuredRef = useRef(null);

  const featured = projects.projects.filter((p) => p.featured);
  const rest = projects.projects.filter((p) => !p.featured);

  const categories = ['all', ...new Set(projects.projects.map((p) => p.category))];

  useEffect(() => {
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(max-width: 768px)').matches;

    if (prefersReduced || isMobile || !featuredRef.current) return;

    const container = featuredRef.current;
    const cards = container.querySelectorAll('.work-card');
    if (cards.length === 0) return;

    // Calculate total width needed for horizontal scroll
    const totalWidth = cards[0].offsetWidth * cards.length + 40 * (cards.length - 1);

    gsap.to(container, {
      x: () => -(totalWidth - container.parentElement.offsetWidth),
      ease: 'none',
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: () => `+=${totalWidth}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
      },
    });

    // Fade in cards as they scroll into view
    gsap.fromTo(
      cards,
      { opacity: 0.4, scale: 0.95 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: container,
          start: 'top 80%',
          once: true,
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [filter]);

  return (
    <section id="work" className="page-section relative z-10" style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-8">
          <span className="section-label">Work</span>
          <h2 className="mb-4">What I build</h2>
        </div>

        {/* Filter tabs */}
        <div className="mb-10 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-mono text-text-muted transition-colors ${
                filter === cat ? 'bg-accent text-bg' : 'hover:text-accent'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured work - pinned horizontal scroll on desktop */}
        <div className="mb-12">
          <h3 className="mb-6 text-lg font-semibold">Featured</h3>
          <div
            ref={featuredRef}
            className="relative overflow-hidden"
            style={{ height: '500px' }}
          >
            <div
              className={`flex ${!(
                typeof window.matchMedia === 'function' &&
                window.matchMedia('(max-width: 768px)').matches
              ) ? 'flex-nowrap' : 'flex-wrap' } gap-8`}
            >
              {featured
                .filter((p) => filter === 'all' || p.category === filter)
                .map((project) => (
                  <motion.div
                    key={project.slug}
                    className="work-card group relative flex-shrink-0 w-[500px] overflow-hidden border border-border bg-surface p-6"
                    whileHover={{ y: -6 }}
                  >
                    <div className="aspect-[16/9] mb-4 rounded-lg overflow-hidden bg-surface-2">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center rounded-lg bg-surface-2 text-sm text-text-muted">
                          {project.name} - image pending
                        </div>
                      )}
                    </div>
                    <h4 className="mb-2 text-lg font-semibold group-hover:text-accent transition-colors">
                      {project.name}
                    </h4>
                    <p className="mb-4 text-sm text-text-muted line-clamp-2">
                      {project.shortDescription}
                    </p>
                    {project.outcome && (
                      <p className="mb-4 text-xs text-accent font-medium">
                        Outcome: {project.outcome}
                      </p>
                    )}
                    <NavLink to={`/work/${project.slug}`} className="link-arrow">
                      Explore project
                    </NavLink>
                  </motion.div>
                ))}
            </div>
          </div>
        </div>

        {/* More work - smaller cards */}
        {rest.length > 0 && (
          <div>
            <h3 className="mb-6 text-lg font-semibold">More work</h3>
            <div className="grid gap-6 md:grid-cols-3">
              {rest
                .filter((p) => filter === 'all' || p.category === filter)
                .map((project) => (
                  <motion.div
                    key={project.slug}
                    whileHover={{ y: -4 }}
                    className="rounded-lg border border-border bg-surface p-4"
                  >
                    <div className="h-24 rounded-lg overflow-hidden mb-3 bg-surface-2">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center rounded-lg bg-surface-2 text-xs text-text-muted">
                          {project.name} - image pending
                        </div>
                      )}
                    </div>
                    <h4 className="mb-2 text-base font-semibold">{project.name}</h4>
                    <p className="mb-3 text-xs text-text-muted line-clamp-2">
                      {project.shortDescription}
                    </p>
                    <NavLink to={`/work/${project.slug}`} className="link-arrow text-xs">
                      Case study
                    </NavLink>
                  </motion.div>
                ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
