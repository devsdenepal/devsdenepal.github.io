import React from 'react';
import projects from '../data/projects.json';
import { NavLink, useParams } from 'react-router-dom';
import { useDocumentMeta } from '../lib/useDocumentMeta';

const WorkCaseStudy = () => {
  const { slug } = useParams();
  const project = projects.projects.find((p) => p.slug === slug);

  const title = project ? `${project.name} - Dev Gautam Kumar` : 'Project not found - Dev Gautam Kumar';
  useDocumentMeta(title);

  if (!project) {
    return <p className="text-text-muted">Project not found.</p>;
  }

  return (
    <section className="page-section">
      <div className="mx-auto w-full max-w-2xl px-6 py-12">
        <div className="rounded-lg border border-border bg-panel p-8">
          <h1 className="mb-6 text-3xl">{project.name}</h1>
          <p className="mb-6 text-base text-text-paragraph">
            {project.shortDescription}
          </p>

          {/* TODO: replace with project screenshot. 16:9 image slot. */}
          {project.image && (
            <img src={project.image} alt={project.name} className="aspect-video w-full object-cover mb-6" loading="lazy" />
          )}

          <div className="mb-6">
            <h3 className="mb-3 font-medium">Outcome</h3>
            {project.outcome ? (
              <p className="text-text-paragraph">{project.outcome}</p>
            ) : (
              <p className="text-sm text-text-muted">TODO: outcome to be supplied.</p>
            )}
          </div>

          {project.problem && (
            <div className="mb-6">
              <h3 className="mb-3 font-medium">Problem</h3>
              <p className="text-text-paragraph">{project.problem}</p>
            </div>
          )}

          {project.role && (
            <div className="mb-6">
              <h3 className="mb-3 font-medium">My role</h3>
              <p className="text-text-paragraph">{project.role}</p>
            </div>
          )}

          {project.decisions && project.decisions.length > 0 && (
            <div className="mb-6">
              <h3 className="mb-3 font-medium">Decisions</h3>
              {project.decisions.map((d, i) => (
                <div key={i} className="mb-3">
                  <p className="mb-1 text-sm font-medium text-text-heading">{d.title}</p>
                  <p className="text-text-paragraph">{d.why}</p>
                </div>
              ))}
            </div>
          )}

          {project.process && project.process.length > 0 && (
            <div className="mb-6">
              <h3 className="mb-3 font-medium">Process</h3>
              <ul className="list-disc list-inside space-y-2 text-base text-text-paragraph">
                {project.process.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="mb-6 flex flex-wrap gap-4">
            {project.links?.repo && (
              <a href={project.links.repo} target="_blank" rel="noopener noreferrer" className="link-arrow">
                Repository
              </a>
            )}
            {project.links?.writeup && (
              <a href={project.links.writeup} target="_blank" rel="noopener noreferrer" className="link-arrow">
                Read writeup
              </a>
            )}
            {project.liveDemoUrl && (
              <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer" className="link-arrow">
                Live demo
              </a>
            )}
          </div>

          <h3 className="mb-3 mt-8 font-medium">Description</h3>
          <p className="text-text-paragraph">{project.detailedDescription}</p>

          <h3 className="mb-3 mt-8 font-medium">Technologies</h3>
          <div className="flex flex-wrap gap-2">
            {(project.technologies || []).map((tech) => (
              <span key={tech} className="tag">{tech}</span>
            ))}
          </div>

          <h3 className="mb-3 mt-8 font-medium">Features</h3>
          {project.name === 'PhantomBlitz' ? (
            <>
              <p className="text-text-paragraph">
                Authorized security research tool. Intended for use in lab or authorized
                testing contexts only. For full details, see the repository.
              </p>
              <a
                href={project.links?.repo || 'https://github.com/Krimson-Squad/PhantomBlitz'}
                target="_blank"
                rel="noopener noreferrer"
                className="link-arrow mt-3"
              >
                View repository
              </a>
            </>
          ) : (
            project.features?.map((f, i) => (
              <p key={i} className="text-text-paragraph">
                {f}
              </p>
            ))
          )}

          <NavLink to="/work" className="link-arrow mt-8 block">
            Back to work
          </NavLink>
        </div>
      </div>
    </section>
  );
};

export default WorkCaseStudy;