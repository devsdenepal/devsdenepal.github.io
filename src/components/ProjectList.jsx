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
          <p style={{ marginBottom: '2rem', color: 'var(--color-text-paragraph)', fontSize: '1rem' }}>
            A curated selection of strong projects. Not every repository is shown here.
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
          <h2 id="all-heading">Other Projects</h2>
          <p style={{ marginBottom: '2rem', color: 'var(--color-text-paragraph)', fontSize: '1rem' }}>
            Additional projects, including experimental, prototype, and archived work.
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
