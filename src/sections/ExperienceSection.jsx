import React from 'react';
import { gsap, ScrollTrigger } from '../lib/gsap.js';
import { useRef, useEffect } from 'react';
import experience from '../data/experience.json';

export default function ExperienceSection() {
  const timelineRef = useRef(null);
  const lineRef = useRef(null);

  // Group experience by organization
  const byOrg = new Map();
  experience.experiences.forEach((role) => {
    const group = byOrg.get(role.organization) || [];
    group.push(role);
    byOrg.set(role.organization, group);
  });
  byOrg.forEach((roles) => {
    roles.sort((a, b) => {
      const aStart = a.startDate || '';
      const bStart = b.startDate || '';
      return bStart.localeCompare(aStart);
    });
  });

  useEffect(() => {
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReduced && timelineRef.current && lineRef.current) {
      // Draw the vertical timeline line
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
            scrub: true,
            once: true,
          },
        }
      );

      // Fade in org groups with stagger
      const orgGroups = timelineRef.current.querySelectorAll('.org-group');
      gsap.fromTo(
        orgGroups,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section id="experience" className="page-section relative z-10" style={{ backgroundColor: 'var(--color-surface)' }}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-8">
          <span className="section-label">Experience</span>
          <h2 className="mb-4">Where I've worked</h2>
        </div>

        <div ref={timelineRef} className="relative">
          {/* Vertical timeline line */}
          <div
            ref={lineRef}
            className="absolute left-8 top-0 bottom-0 w-[2px] bg-border"
            style={{ transformOrigin: 'bottom' }}
          />

          {[...byOrg.entries()].map(([organization, roles]) => (
            <section key={organization} className="org-group relative pl-16 mb-10">
              <div className="absolute left-7 top-2 w-3 h-3 rounded-full bg-accent border-2 border-surface" />
              <h3 className="mb-3 text-lg font-semibold">{organization}</h3>
              <ul className="space-y-3 text-base text-text-muted">
                {roles.map((role) => (
                  <li key={`${role.role}-${role.startDate || ''}`}>
                    <span className="font-medium text-text-heading">{role.role}</span>{' '}
                    {role.startDate ? (
                      <span className="text-text-muted">({role.startDate})</span>
                    ) : (
                      <span className="text-accent">[TODO: date]</span>
                    )}
                    {role.responsibilities && role.responsibilities.length > 0 && (
                      <>
                        <br />
                        <span className="text-text-muted">{role.responsibilities.join(' ')}</span>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
