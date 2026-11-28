import React from 'react';
import projects from '../data/projects.json';
import ProjectCard from './ProjectCard';

const ProjectList = () => {
  const featured = projects.projects.filter((project) => project.featured);
  const rest = projects.projects.filter((project) => !project.featured);

  return (
    <>
      {featured.length > 0 && (
        <section className="page-section" aria-labelledby="featured-heading">
          <h2 id="featured-heading" className="mb-4">Featured Projects</h2>
          <p className="mb-8 text-base leading-relaxed text-text-paragraph">
            Selected work across AI products, OSINT tooling, and security research.
          </p>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featured.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      )}

      {rest.length > 0 && (
        <section className="page-section" aria-labelledby="all-heading">
          <h2 id="all-heading" className="mb-4">More Selected Projects</h2>
          <p className="mb-8 text-base leading-relaxed text-text-paragraph">
            Applied work in Android security, payload research, and open-source tooling.
          </p>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {rest.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      )}
    </>
  );
};

export default ProjectList;
