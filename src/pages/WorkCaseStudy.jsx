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

  const title = project
    ? `${project.name} - Dev Gautam Kumar`
    : 'Project not found - Dev Gautam Kumar';
  const description = project
    ? project.shortDescription
    : 'The requested project case study could not be found.';
  useDocumentMeta(
    title,
    description,
    project
      ? {
          canonicalPath: `/work/${project.slug}`,
          image: project.image || null,
          imageAlt: `${project.name} preview`,
          ogType: 'article',
          robots: 'index, follow',
          schema: {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'SoftwareSourceCode',
                name: project.name,
                description: project.detailedDescription || project.shortDescription,
                url: `https://devsdenepal.xyz/work/${project.slug}`,
                ...(project.repositoryUrl ? { codeRepository: project.repositoryUrl } : {}),
                ...(project.image ? { image: `https://devsdenepal.xyz${project.image}` } : {}),
                ...(project.technologies?.length ? { programmingLanguage: project.technologies } : {}),
                author: { '@id': 'https://devsdenepal.xyz/#person' },
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://devsdenepal.xyz/' },
                  { '@type': 'ListItem', position: 2, name: 'Work', item: 'https://devsdenepal.xyz/#work' },
                  { '@type': 'ListItem', position: 3, name: project.name, item: `https://devsdenepal.xyz/work/${project.slug}` },
                ],
              },
            ],
          },
        }
      : { robots: 'noindex, nofollow' }
  );

  useEffect(() => {
    window.scrollTo(0, 0);
    ScrollTrigger.refresh();
  }, [slug]);

  useEffect(() => {
    if (!project) return;
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReduced && tocRef.current) {
      const sections = [
        'problem',
        'role',
        'decisions',
        'process',
        'outcome',
        'description',
        'technologies',
        'features',
      ];
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && tocRef.current) {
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
  }, [project]);

  if (!project) {
    return (
      <section className="page-section relative z-10 mx-auto max-w-4xl px-6">
        <h1 className="mb-4 text-3xl font-bold">Project not found</h1>
        <p className="mb-6 text-base text-text-muted">
          No case study matches the slug "{slug}".
        </p>
        <div className="flex flex-wrap gap-3">
          <NavLink to="/" className="btn-primary">
            Back to home
          </NavLink>
          <NavLink to="/#work" className="btn-secondary">
            View all work
          </NavLink>
        </div>
      </section>
    );
  }

  const currentIndex = featuredProjects.findIndex((p) => p.slug === slug);
  const nextProject =
    currentIndex >= 0
      ? featuredProjects[(currentIndex + 1) % featuredProjects.length]
      : null;
  const prevProject =
    currentIndex >= 0
      ? featuredProjects[(currentIndex - 1 + featuredProjects.length) % featuredProjects.length]
      : null;

  const tocItems = [
    { id: 'cs-problem', label: 'Problem', show: Boolean(project.problem) },
    { id: 'cs-role', label: 'My role', show: Boolean(project.role) },
    {
      id: 'cs-decisions',
      label: 'Key decisions',
      show: Boolean(project.decisions && project.decisions.length > 0),
    },
    {
      id: 'cs-process',
      label: 'Process',
      show: Boolean(project.process && project.process.length > 0),
    },
    { id: 'cs-outcome', label: 'Outcome', show: Boolean(project.outcome) },
    { id: 'cs-description', label: 'Description', show: Boolean(project.detailedDescription) },
    { id: 'cs-technologies', label: 'Technologies', show: true },
    {
      id: 'cs-features',
      label: 'Features',
      show: Boolean(project.features && project.features.length > 0),
    },
  ].filter((item) => item.show);

  return (
    <section
      className="page-section relative z-10"
      style={{ backgroundColor: 'var(--color-bg)' }}
    >
      <div className="mx-auto max-w-6xl px-6 lg:flex lg:items-start lg:gap-12">
        <aside
          ref={tocRef}
          aria-label="Case study sections"
          className="hidden lg:sticky lg:top-24 lg:flex lg:w-48 lg:shrink-0 lg:flex-col"
        >
          <h2 className="mb-3 text-xs font-semibold text-text-muted">
            On this page
          </h2>
          <nav className="flex flex-col space-y-2">
            {tocItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-xs font-medium text-text-muted transition-colors hover:text-accent"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </aside>

        <div className="min-w-0 flex-1">
          {project.image && (
            <div className="relative mb-8 overflow-hidden rounded-xl border border-border bg-surface-2">
              <img
                src={project.image}
                alt={project.name}
                className="h-[260px] w-full object-cover md:h-[400px]"
                loading="eager"
                width={1200}
                height={600}
                onLoad={() => ScrollTrigger.refresh()}
              />
            </div>
          )}

          <div className="max-w-3xl">
            <h1 className="mb-6 text-3xl font-bold md:text-4xl">
              {project.name}
            </h1>
            <p className="mb-8 text-lg text-text-muted">{project.shortDescription}</p>

            {project.problem && (
              <div id="cs-problem" className="mb-8">
                <h2 className="mb-3 text-xl font-semibold">Problem</h2>
                <p className="text-base text-text-paragraph">{project.problem}</p>
              </div>
            )}

            {project.role && (
              <div id="cs-role" className="mb-8">
                <h2 className="mb-3 text-xl font-semibold">My role</h2>
                <p className="text-base text-text-paragraph">{project.role}</p>
              </div>
            )}

            {project.decisions && project.decisions.length > 0 && (
              <div id="cs-decisions" className="mb-8">
                <h2 className="mb-3 text-xl font-semibold">Key decisions</h2>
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
                <h2 className="mb-3 text-xl font-semibold">Process</h2>
                <ul className="list-inside list-disc space-y-3 text-base text-text-paragraph">
                  {project.process.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ul>
              </div>
            )}

            {project.outcome && (
              <div id="cs-outcome" className="mb-8">
                <h2 className="mb-3 text-xl font-semibold">Outcome</h2>
                <p className="text-base text-text-paragraph">{project.outcome}</p>
              </div>
            )}

            <div id="cs-description" className="mb-8">
              <h2 className="mb-3 text-xl font-semibold">Description</h2>
              <p className="text-base text-text-paragraph">{project.detailedDescription}</p>
            </div>

            <div id="cs-technologies" className="mb-8">
              <h2 className="mb-3 text-xl font-semibold">Technologies</h2>
              <div className="flex flex-wrap gap-2">
                {(project.technologies || []).map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.features && project.features.length > 0 && (
              <div id="cs-features" className="mb-8">
                <h2 className="mb-3 text-xl font-semibold">Features</h2>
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
                  <ul className="list-inside list-disc space-y-2 text-base text-text-paragraph">
                    {project.features.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            <div className="mb-8 flex flex-wrap gap-4">
              {project.links?.repo && (
                <a
                  href={project.links.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-arrow"
                >
                  Repository
                </a>
              )}
              {project.links?.writeup && (
                <a
                  href={project.links.writeup}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-arrow"
                >
                  Read writeup
                </a>
              )}
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-arrow"
                >
                  Live demo
                </a>
              )}
            </div>

            {prevProject && nextProject && (
              <div className="mt-12 flex flex-wrap items-start justify-between gap-4 border-t border-border pt-8">
                <NavLink
                  to={`/work/${prevProject.slug}`}
                  className="flex items-center gap-3 text-sm font-medium text-text-muted transition-colors hover:text-accent"
                >
                  <span aria-hidden="true">←</span>
                  <span>Previous: {prevProject.name}</span>
                </NavLink>
                <NavLink
                  to={`/work/${nextProject.slug}`}
                  className="flex items-center gap-3 text-sm font-medium text-text-muted transition-colors hover:text-accent"
                >
                  <span>Next: {nextProject.name}</span>
                  <span aria-hidden="true">→</span>
                </NavLink>
              </div>
            )}

            <NavLink to="/#work" className="link-arrow mt-8 block">
              Back to work
            </NavLink>
          </div>
        </div>
      </div>
    </section>
  );
}
