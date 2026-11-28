import React from 'react';
import { motion as Motion } from 'framer-motion';
import ProjectCard from '../components/ProjectCard';
import { StaggerGrid } from '../components/Motion';
import { fadeUp, viewport } from '../lib/motion';
import projects from '../data/projects.json';

const ProjectListPage = () => {
  const featured = projects.projects.filter((project) => project.featured);
  const rest = projects.projects.filter((project) => !project.featured);

  return (
    <>
      {featured.length > 0 && (
        <Motion.section
          className="page-section"
          aria-labelledby="featured-heading"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={fadeUp}
        >
          <h2 id="featured-heading" className="mb-4">Featured Projects</h2>
          <p className="mb-8 text-base leading-relaxed text-text-paragraph">
            Selected work across AI products, OSINT tooling, and security research.
          </p>
          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featured.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </StaggerGrid>
          <div className="mt-8 text-center">
            <NavLink to="/projects" className="link-arrow">View all projects</NavLink>
          </div>
        </Motion.section>
      )}

      {rest.length > 0 && (
        <Motion.section
          className="page-section"
          aria-labelledby="all-heading"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={fadeUp}
        >
          <h2 id="all-heading" className="mb-4">More Selected Projects</h2>
          <p className="mb-8 text-base leading-relaxed text-text-paragraph">
            Applied work in Android security, payload research, and open-source tooling.
          </p>
          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {rest.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </StaggerGrid>
        </Motion.section>
      )}
    </>
  );
};

export default ProjectListPage;