import React from 'react';
import { motion as Motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import projects from '../data/projects.json';
import ProjectCard from '../components/ProjectCard';
import { StaggerGrid } from '../components/Motion';
import { fadeUp, viewport } from '../lib/motion';
import { useDocumentMeta } from '../lib/useDocumentMeta';

const WorkPage = () => {
  useDocumentMeta('Work - Dev Gautam Kumar');
  const featured = projects.projects.filter((project) => project.featured);
  const rest = projects.projects.filter((project) => !project.featured);

  return (
    <>
      {featured.length > 0 && (
        <Motion.section
          className="page-section"
          aria-labelledby="work-featured-heading"
          initial="visible"
          whileInView="visible"
          viewport={viewport}
          variants={fadeUp}
        >
          <h1 id="work-featured-heading" className="mb-8">Featured Work</h1>
          {featured.map((project) => (
            <Motion.div
              key={project.slug}
              className="card mb-8"
              variants={fadeUp}
            >
              <div className="aspect-video w-full overflow-hidden rounded-t-lg">
                {project.image ? (
                  <img src={project.image} alt={project.name} className="w-full h-full object-cover" loading="lazy" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-panel text-sm text-text-muted">
                    {/* TODO: add project screenshot/image. 16:9 slot. */}
                    {project.name} — image pending
                  </div>
                )}
              </div>
              <div className="p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-2xl">{project.name}</h3>
                  <span className={`badge-label ${project.status === 'product' ? 'border-primary bg-primary/10 text-primary' : 'border-secondary bg-secondary/10 text-secondary'}`}>
                    {project.status === 'product' ? 'Product' : 'Public'}
                  </span>
                </div>
                <p className="mt-3 text-base text-text-paragraph">{project.shortDescription}</p>
                {project.outcome && (
                  <p className="mt-3 text-base text-text-paragraph">
                    <span className="font-medium text-primary">Outcome: </span>
                    {project.outcome}
                  </p>
                )}
                <div className="mt-4 flex flex-wrap gap-2">
                  {(project.technologies || []).slice(0, 6).map((tech) => (
                    <span key={tech} className="tag">{tech}</span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  {project.links?.repo && (
                    <a href={project.links.repo} target="_blank" rel="noopener noreferrer" className="link-arrow">
                      Repository →
                    </a>
                  )}
                  {project.liveDemoUrl && (
                    <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer" className="link-arrow">
                      Live demo →
                    </a>
                  )}
                  <NavLink to={`/work/${project.slug}`} className="link-arrow">
                    Read case study →
                  </NavLink>
                </div>
              </div>
            </Motion.div>
          ))}
        </Motion.section>
      )}

      {rest.length > 0 && (
        <Motion.section
          className="page-section"
          aria-labelledby="work-rest-heading"
          initial="visible"
          whileInView="visible"
          viewport={viewport}
          variants={fadeUp}
        >
          <h2 id="work-rest-heading" className="mb-8">More Work</h2>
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

export default WorkPage;
