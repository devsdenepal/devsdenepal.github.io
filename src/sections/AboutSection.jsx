import React from 'react';
import { motion } from 'motion/react';
import identity from '../data/identity.json';
import experience from '../data/experience.json';

export default function AboutSection() {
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

  return (
    <section
      id="about"
      className="page-section relative z-10"
      style={{ backgroundColor: 'var(--surface)' }}
    >
      <div className="max-w-4xl mx-auto px-6">
        <div ref={headingRef} className="mb-8">
          <span className="section-label">About me</span>
          <h2 className="mb-4">I build tools that help people see clearly</h2>
        </div>

        <p ref={introRef} className="mb-10 text-lg leading-relaxed text-text-muted">
          I build AI design tools and OSINT tooling for creatives and
          researchers. My work sits at the intersection of applied AI,
          open-source intelligence, and security research. Everything I ship
          is public and auditable.
        </p>

        {/* Experience timeline grouped by org */}
        <div ref={timelineRef} className="space-y-10">
          {[...byOrg.entries()].map(([organization, roles]) => (
            <section key={organization} className="mb-8">
              <h3 className="mb-3 text-lg font-semibold">
                {organization}
              </h3>
              <ul className="list-disc list-inside space-y-3 text-base text-text-muted">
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
