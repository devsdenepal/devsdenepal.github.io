import React from 'react';
import experience from '../data/experience.json';
import identity from '../data/identity.json';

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
      <div className="mx-auto max-w-4xl px-6">
        <div className="mb-6">
          <h2 className="mb-3">About</h2>
          <p className="text-sm font-medium text-accent">{identity.location}</p>
        </div>

        <p className="mb-8 text-lg leading-relaxed text-text-paragraph">
          I build AI design tools and open-source intelligence software, and keep my code and technical writing public for inspection.
        </p>

        {currentRoles.length > 0 && (
          <div className="mb-8">
            <h3 className="mb-3 text-lg font-semibold">Currently</h3>
            <ul className="list-inside list-disc space-y-2 text-base text-text-muted">
              {currentRoles.map((role) => (
                <li key={`${role.role}-${role.organization}`}>
                  <span className="font-medium text-text-heading">{role.role}</span> at{' '}
                  <span className="text-text-paragraph">{role.organization}</span>
                  {role.startDate ? (
                    <span className="text-text-muted"> ({role.startDate} to present)</span>
                  ) : null}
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
