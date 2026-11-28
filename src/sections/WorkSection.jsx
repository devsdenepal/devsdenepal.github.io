import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react'; // eslint-disable-line no-unused-vars
import { useGSAP } from '@gsap/react';
import { NavLink } from 'react-router-dom';
import projects from '../data/projects.json';
import { gsap, ScrollTrigger } from '../lib/gsap.js';

export default function WorkSection() {
  const [filter, setFilter] = useState('all');
  const [prefersReduced, setPrefersReduced] = useState(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const sectionRef = useRef(null);
  const featuredRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setPrefersReduced(mq.matches);
    setPrefersReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const featured = projects.projects.filter(
    (p) => p.featured && (filter === 'all' || p.category === filter)
  );
  const rest = projects.projects.filter(
    (p) => !p.featured && (filter === 'all' || p.category === filter)
  );

  const categories = ['all', ...new Set(projects.projects.map((p) => p.category))];

  useGSAP(
    () => {
      const isDesktop =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(min-width: 1024px)').matches;

      const container = featuredRef.current;
      const track = trackRef.current;
      if (prefersReduced || !isDesktop || !container || !track) return;

      const cards = container.querySelectorAll('.work-card');
      if (cards.length <= 1) return;

      const getDistance = () => Math.max(0, track.scrollWidth - container.clientWidth);
      if (getDistance() <= 0) return;

      gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          start: 'top 76px',
          end: () => `+=${Math.max(1, getDistance())}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
    },
    { scope: sectionRef, dependencies: [filter, prefersReduced], revertOnUpdate: true }
  );

  return (
    <section
      ref={sectionRef}
      id="work"
      className="page-section relative z-10"
      style={{ backgroundColor: 'var(--color-bg)' }}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-8">
          <h2 className="mb-3">What I build</h2>
        </div>

        {/* Filter tabs */}
        <div role="group" aria-label="Filter projects by category" className="mb-10 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(cat)}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-accent bg-accent font-semibold text-bg'
                    : 'border-border bg-surface text-text-paragraph hover:border-accent hover:text-accent'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Featured work - pinned horizontal scroll on desktop only, stacked on tablet/mobile/reducedMotion */}
        {featured.length > 0 && (
          <div className="mb-14">
            <h3 className="mb-4 text-lg font-semibold">Featured</h3>
            <div
              ref={featuredRef}
              className={
                prefersReduced
                  ? 'relative'
                  : 'relative lg:flex lg:h-[min(78vh,680px)] lg:items-center lg:overflow-hidden'
              }
            >
              <div
                ref={trackRef}
                className={
                  prefersReduced
                    ? 'flex flex-col gap-6'
                    : 'flex flex-col gap-6 lg:flex-row lg:flex-nowrap lg:items-stretch lg:gap-8'
                }
              >
                {featured.map((project) => (
                  <motion.article
                    key={project.slug}
                    className="work-card group relative flex w-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-surface p-6 lg:w-[460px] lg:shrink-0"
                    whileHover={{ y: -4 }}
                  >
                    <div>
                      {project.image ? (
                        <div className="mb-4 aspect-[16/9] overflow-hidden rounded-lg bg-surface-2">
                          <img
                            src={project.image}
                            alt={project.name}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            loading="lazy"
                            onLoad={() => {
                              if (!prefersReduced && window.matchMedia('(min-width: 1024px)').matches) {
                                ScrollTrigger.refresh();
                              }
                            }}
                          />
                        </div>
                      ) : null}
                      <h4 className="mb-2 text-lg font-semibold transition-colors group-hover:text-accent">
                        {project.name}
                      </h4>
                      <p className="mb-4 line-clamp-2 text-sm text-text-muted">
                        {project.shortDescription}
                      </p>
                      {project.outcome && (
                        <p className="mb-4 text-xs font-medium text-accent">
                          Outcome: {project.outcome}
                        </p>
                      )}
                    </div>
                    <NavLink to={`/work/${project.slug}`} className="link-arrow">
                      Read case study
                    </NavLink>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* More work */}
        {rest.length > 0 && (
          <div>
            <h3 className="mb-6 text-lg font-semibold">More work</h3>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((project) => (
                <motion.article
                  key={project.slug}
                  whileHover={{ y: -4 }}
                  className="flex flex-col justify-between rounded-xl border border-border bg-surface p-5"
                >
                  <div>
                    {project.image ? (
                      <div className="mb-3 h-36 overflow-hidden rounded-lg bg-surface-2">
                        <img
                          src={project.image}
                          alt={project.name}
                          className="h-full w-full object-cover"
                          loading="lazy"
                          onLoad={() => {
                            if (!prefersReduced && window.matchMedia('(min-width: 1024px)').matches) {
                              ScrollTrigger.refresh();
                            }
                          }}
                        />
                      </div>
                    ) : null}
                    <h4 className="mb-2 text-base font-semibold">{project.name}</h4>
                    <p className="mb-4 line-clamp-2 text-xs text-text-muted">
                      {project.shortDescription}
                    </p>
                  </div>
                  <NavLink to={`/work/${project.slug}`} className="link-arrow text-xs">
                    Case study
                  </NavLink>
                </motion.article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
