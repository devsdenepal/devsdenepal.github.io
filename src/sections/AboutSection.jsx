import React from 'react';
import experience from '../data/experience.json';

export default function AboutSection() {
  const currentRoles = experience.experiences.filter(
    (role) => role.status === 'current'
  );

  return (
    <section
      id="about"
      className="page-section relative z-10"
      style={{ backgroundColor: 'var(--color-surface)' }}
    >
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-8">
          <span className="section-label">About me</span>
          <h2 className="mb-4">I build tools that help people see clearly</h2>
        </div>

        <p className="mb-6 text-lg leading-relaxed text-text-muted">
          I build AI design tools and OSINT tooling for creatives and
          researchers. My work sits at the intersection of applied AI,
          open-source intelligence, and security research. Everything I ship
          is public and auditable.
        </p>

        {currentRoles.length > 0 && (
          <div className="mb-8">
            <h3 className="mb-3 text-lg font-semibold">Currently</h3>
            <ul className="list-disc list-inside space-y-3 text-base text-text-muted">
              {currentRoles.map((role) => (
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
          </div>
        )}

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary inline-flex items-center gap-2"
        >
          Download Resume
        </a>
      </div>
    </section>
  );
}
