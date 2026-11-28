import React from 'react';
import projects from '../data/projects.json';

export default function SkillsSection() {
  const allTechs = new Set();
  projects.projects.forEach((project) => {
    (project.technologies || []).forEach((tech) => allTechs.add(tech));
  });

  const categoryMap = {
    Languages: ['Python', 'JavaScript', 'Bash', 'Shell', 'PowerShell'],
    Backend: [
      'FastAPI',
      'SQLite',
      'Asyncio',
      'Uvicorn',
      'Generative AI APIs',
      'Design DSL',
      'AI-guided search',
    ],
    Frontend: ['React', 'Fabric.js', 'React Flow'],
    'Security & OSINT': ['DNS', 'DoH', 'ADB', 'Networking', 'Payload generation', 'OSINT methods'],
  };

  const skillGroups = [
    { name: 'Languages', techs: ['PowerShell'] },
    { name: 'Backend', techs: [] },
    { name: 'Frontend', techs: [] },
    { name: 'Security & OSINT', techs: [] },
    { name: 'Tools', techs: [] },
  ];

  allTechs.forEach((tech) => {
    let placed = false;
    for (const group of skillGroups) {
      const expected = categoryMap[group.name];
      if (expected && expected.includes(tech)) {
        group.techs.push(tech);
        placed = true;
        break;
      }
    }
    if (!placed) {
      skillGroups.find((g) => g.name === 'Tools').techs.push(tech);
    }
  });

  skillGroups.forEach((g) => g.techs.sort());

  return (
    <section
      id="skills"
      className="page-section relative z-10"
      style={{ backgroundColor: 'var(--color-bg)' }}
    >
      <div className="mx-auto max-w-4xl px-6">
        <div className="mb-8">
          <h2 className="mb-3">Tools of the trade</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups
            .filter((g) => g.techs.length > 0)
            .map((group) => (
              <div
                key={group.name}
                className="rounded-xl border border-border bg-surface p-5"
              >
                <h3 className="mb-2 text-base font-semibold text-text-heading">
                  {group.name}
                </h3>
                <p className="text-sm leading-relaxed text-text-muted">
                  {group.techs.join(', ')}.
                </p>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
