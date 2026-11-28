import React from 'react';
import { Container } from 'react-bootstrap';
import projects from '../data/projects.json';
import ProjectCard from './ProjectCard';

const ProjectList = () => {
  const featured = projects.projects.filter((p) => p.featured);
  const rest = projects.projects.filter((p) => !p.featured);

  return (
    <Container>
      {featured.length > 0 && (
        <section className="page-section" aria-labelledby="featured-heading">
          <h2 id="featured-heading">Featured Projects</h2>
          <p style={{ marginBottom: '2rem', color: 'var(--color-text-paragraph)', fontSize: 'var(--text-base)' }}>
            A curated selection of the strongest work across AI, security tooling, and open-source education.
          </p>
          <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
            {featured.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      )}
      {rest.length > 0 && (
        <section className="page-section" aria-labelledby="all-heading">
          <h2 id="all-heading">More Selected Projects</h2>
          <p style={{ marginBottom: '2rem', color: 'var(--color-text-paragraph)', fontSize: 'var(--text-base)' }}>
            Applied work in AI products, OSINT tooling, and modern web engineering.
          </p>
          <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
            {rest.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      )}
    </Container>
  );
};

export default ProjectList;
