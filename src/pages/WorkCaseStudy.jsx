import React, { useRef, useEffect } from 'react';
import projects from '../data/projects.json';
import { NavLink, useParams } from 'react-router-dom';
import { useDocumentMeta } from '../lib/useDocumentMeta';
import { ScrollTrigger } from '../lib/gsap.js';

const allProjects = projects.projects;
const featuredProjects = allProjects.filter((p) => p.featured);

export default function WorkCaseStudy() {
  const { slug } = useParams();
  const project = allProjects.find((p) => p.slug === slug);
  const tocRef = useRef(null);

  const title = project ? `${project.name} - Dev Gautam Kumar` : 'Project not found - Dev Gautam Kumar';
  useDocumentMeta(title);

  useEffect(() => {
    if (!project) return;
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReduced && tocRef.current) {
      // Highlight TOC links on scroll
      const sections = ['problem', 'role', 'decisions', 'process', 'outcome', 'description', 'technologies', 'features'];
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              tocRef.current.querySelectorAll('a').forEach((link) => {
                link.classList.toggle('text-accent', link.getAttribute('href') === `#${id}`);
              });
            }
          });
        },
        { rootMargin: '-20% 0% -60% 0%', threshold: 0.1 }
      );

      sections.forEach((s) => {
        const el = document.getElementById(`cs-${s}`);
        if (el) observer.observe(el);
      });

      return () => observer.disconnect();
    }
  }, [project, tocRef]);

  if (!project) {
    return <p className="text-text-muted">Project not found.</p>;
  }

  // Find next/prev in featured list
  const currentIndex = featuredProjects.findIndex((p) => p.slug === slug);
  const nextProject = currentIndex >= 0 ? featuredProjects[(currentIndex + 1) % featuredProjects.length] : null;
  const prevProject = currentIndex >= 0 ? featuredProjects[(currentIndex - 1 + featuredProjects.length) % featuredProjects.length] : null;

  return (
    <section className="page-section relative z-10" style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Sticky TOC on desktop */}
        <aside
          ref={tocRef}
          className="hidden lg:flex lg:w-1/6 lg:flex-col lg:items-start lg:pt-20"
        >
          <h4 className="mb-3 text-xs font-mono uppercase tracking-wider text-text-muted">On this page</h4>
          <nav className="space-y-2">
            {[
              { id: 'cs-problem', label: 'Problem' },
              { id: 'cs-role', label: 'My role' },
              { id: 'cs-decisions', label: 'Key decisions' },
              { id: 'cs-process', label: 'Process' },
              { id: 'cs-outcome', label: 'Outcome' },
              { id: 'cs-description', label: 'Description' },
              { id: 'cs-technologies', label: 'Technologies' },
              { id: 'cs-features', label: 'Features' },
            ].filter((item) => {
              if (item.id === 'cs-problem' && !project.problem) return false;
              if (item.id === 'cs-role' && !project.role) return false;
              if (item.id === 'cs-decisions' && (!project.decisions || project.decisions.length === 0)) return false;
              if (item.id === 'cs-process' && (!project.process || project.process.length === 0)) return false;
              if (item.id === 'cs-outcome' && !project.outcome) return false;
              if (item.id === 'cs-features' && (!project.features || project.features.length === 0)) return false;
              return true;
            }).map((item) => (
              <NavLink
                key={item.id}
                to={`#${item.id}`}
                className="text-xs font-mono text-text-muted transition-colors hover:text-accent"
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </aside>

        <div className="lg:w-5/6 lg:ml-1/6">
          {/* Full-width hero image */}
          {project.image && (
            <div className="relative mb-8 rounded-xl overflow-hidden border border-border bg-surface-2">
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-[400px] object-cover"
                loading="lazy"
                width={1200}
                height={600}
              />
            </div>
          )}

          <div className="max-w-3xl">
            <h1 className="mb-6 text-3xl font-bold tracking-tighter">{project.name}</h1>
            <p className="mb-8 text-lg text-text-muted">
              {project.shortDescription}
            </p>

            {project.problem && (
              <div id="cs-problem" className="mb-8">
                <h3 className="mb-3 font-medium">Problem</h3>
                <p className="text-base text-text-paragraph">{project.problem}</p>
              </div>
            )}

            {project.role && (
              <div id="cs-role" className="mb-8">
                <h3 className="mb-3 font-medium">My role</h3>
                <p className="text-base text-text-paragraph">{project.role}</p>
              </div>
            )}

            {project.decisions && project.decisions.length > 0 && (
              <div id="cs-decisions" className="mb-8">
                <h3 className="mb-3 font-medium">Key decisions</h3>
                {project.decisions.map((d, i) => (
                  <div key={i} className="mb-4">
                    <p className="mb-1 text-sm font-medium text-text-heading">{d.title}</p>
                    <p className="text-base text-text-paragraph">{d.why}</p>
                  </div>
                ))}
              </div>
            )}

            {project.process && project.process.length > 0 && (
              <div id="cs-process" className="mb-8">
                <h3 className="mb-3 font-medium">Process</h3>
                <ul className="list-disc list-inside space-y-3 text-base text-text-paragraph">
                  {project.process.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ul>
              </div>
            )}

            {project.outcome && (
              <div id="cs-outcome" className="mb-8">
                <h3 className="mb-3 font-medium">Outcome</h3>
                <p className="text-base text-text-paragraph">{project.outcome}</p>
              </div>
            )}

            <div id="cs-description" className="mb-8">
              <h3 className="mb-3 font-medium">Description</h3>
              <p className="text-base text-text-paragraph">{project.detailedDescription}</p>
            </div>

            <div id="cs-technologies" className="mb-8">
              <h3 className="mb-3 font-medium">Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {(project.technologies || []).map((tech) => (
                  <span key={tech} className="tag">{tech}</span>
                ))}
              </div>
            </div>

            {project.features && project.features.length > 0 && (
              <div id="cs-features" className="mb-8">
                <h3 className="mb-3 font-medium">Features</h3>
                {project.name === 'PhantomBlitz' ? (
                  <>
                    <p className="text-base text-text-paragraph">
                      Authorized security research tool. Intended for use in lab or
                      authorized testing contexts only. For full details, see the
                      repository.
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
                  project.features.map((f, i) => (
                    <p key={i} className="text-base text-text-paragraph">{f}</p>
                  ))
                )}
              </div>
            )}

            <div className="mb-8 flex flex-wrap gap-4">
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

            {/* Next / Previous project links */}
            <div className="mt-12 pt-8 border-t border-border flex justify-between items-start">
              {prevProject && (
                <NavLink to={`/work/${prevProject.slug}`} className="flex items-center gap-3 text-sm font-mono text-text-muted hover:text-accent transition-colors">
                  <span>←</span>
                  <span>Previous: {prevProject.name}</span>
                </NavLink>
              )}
              {nextProject && (
                <NavLink to={`/work/${nextProject.slug}`} className="flex items-center gap-3 text-sm font-mono text-text-muted hover:text-accent transition-colors">
                  <span>Next: {nextProject.name}</span>
                  <span>→</span>
                </NavLink>
              )}
            </div>

            <NavLink to="/work" className="mt-8 block link-arrow">
              Back to work
            </NavLink>
          </div>
        </div>
      </div>
    </section>
  );
}
