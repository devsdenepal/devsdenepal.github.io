import React from 'react';
import projects from '../data/projects.json';

export default function SkillsSection() {
  // Build skill groups from projects.json technologies
  const allTechs = new Set();
  projects.projects.forEach((project) => {
    (project.technologies || []).forEach((tech) => allTechs.add(tech));
  });

  const categoryMap = {
    Languages: ['Python', 'JavaScript', 'Bash', 'Shell'],
    Backend: ['FastAPI', 'SQLite', 'Asyncio', 'Uvicorn', 'Generative AI APIs', 'Design DSL', 'AI-guided search'],
    Frontend: ['React', 'Fabric.js', 'React Flow'],
    'Security/OSINT': ['DNS', 'DoH', 'ADB', 'Networking', 'Payload generation', 'OSINT methods'],
  };

  const skillGroups = [
    { name: 'Languages', techs: [] },
    { name: 'Backend', techs: [] },
    { name: 'Frontend', techs: [] },
    { name: 'Security/OSINT', techs: [] },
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
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-8">
          <span className="section-label">What I use</span>
          <h2 className="mb-4">Tools of the trade</h2>
        </div>

        <div className="space-y-8">
          {skillGroups.map((group) => (
            <section key={group.name} aria-labelledby={`skills-${group.name}`}>
              <h3 id={`skills-${group.name}`} className="mb-3 text-lg font-semibold">
                {group.name}
              </h3>
              <p className="text-base text-text-muted">
                {group.techs.join(', ')}.
              </p>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
