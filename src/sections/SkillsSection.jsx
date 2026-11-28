import React from 'react';
import skills from '../data/skills.json';

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="page-section relative z-10"
      style={{ backgroundColor: 'var(--color-bg)' }}
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-8">
          <h2 className="mb-2">Tools of the trade</h2>
          <p className="text-base text-text-muted">
            Languages, frameworks, and infrastructure used across my projects.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {skills.groups.map((group) => (
            <section
              key={group.name}
              aria-labelledby={`skills-${group.name}`}
              className="rounded-xl border border-border bg-surface p-6"
            >
              <h3
                id={`skills-${group.name}`}
                className="mb-4 text-base font-semibold text-text-heading"
              >
                {group.name}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="tag">
                    {item}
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
