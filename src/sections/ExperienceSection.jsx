import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../lib/gsap.js';
import experience from '../data/experience.json';

export default function ExperienceSection() {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);
  const lineRef = useRef(null);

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

  useGSAP(
    () => {
      const prefersReduced =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReduced || !timelineRef.current || !lineRef.current) return;

      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 0.9,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 80%',
            end: 'bottom 25%',
            scrub: true,
            once: true,
          },
        }
      );

      const orgGroups = timelineRef.current.querySelectorAll('.org-group');
      gsap.from(orgGroups, {
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: timelineRef.current,
          start: 'top 85%',
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="page-section relative z-10"
      style={{ backgroundColor: 'var(--color-surface)' }}
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-8">
          <h2 className="mb-3">Where I've worked</h2>
        </div>

        <div ref={timelineRef} className="relative">
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute bottom-0 left-4 top-0 w-[2px] bg-border md:left-8"
            style={{ transformOrigin: 'top' }}
          />

          {[...byOrg.entries()].map(([organization, roles]) => (
            <section key={organization} className="org-group relative mb-10 pl-10 md:pl-16">
              <div
                aria-hidden="true"
                className="absolute left-[11px] top-2 h-3 w-3 rounded-full border-2 border-surface bg-accent md:left-[27px]"
              />
              <h3 className="mb-3 text-lg font-semibold">{organization}</h3>
              <ul className="space-y-3 text-base text-text-muted">
                {roles.map((role) => (
                  <li key={`${role.role}-${role.startDate || ''}`}>
                    <span className="font-medium text-text-heading">{role.role}</span>{' '}
                    {role.startDate ? (
                      <span className="text-text-muted">({role.startDate})</span>
                    ) : null}
                    {role.responsibilities && role.responsibilities.length > 0 && (
                      <>
                        <br />
                        <span className="text-text-muted">
                          {role.responsibilities.join(' ')}
                        </span>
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
