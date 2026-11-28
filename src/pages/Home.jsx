import React, { useState, useEffect } from 'react';
import { motion as Motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import HeroImage from '/assets/img.png';
import ProjectCard from '../components/ProjectCard';
import { StaggerGrid } from '../components/Motion';
import { fadeUp } from '../lib/motion';
import { EASE_ENTER, viewport } from '../lib/motion';
import { useDocumentMeta } from '../lib/useDocumentMeta';
import identity from '../data/identity.json';
import experience from '../data/experience.json';
import projects from '../data/projects.json';

const Home = () => {
  useDocumentMeta('Dev Gautam Kumar - AI design tools and OSINT tooling');
  const [ready, setReady] = useState(() => {
    if (typeof document === 'undefined') return false;
    return document.readyState === 'complete';
  });

  useEffect(() => {
    if (document.readyState === 'complete') {
      setReady(true);
      return;
    }
    const handleLoad = () => setReady(true);
    window.addEventListener('load', handleLoad);
    return () => window.removeEventListener('load', handleLoad);
  }, []);

  const currentRoles = experience.experiences.filter(
    (role) => role.status === 'current'
  );

  const featuredProjects = projects.projects.filter((project) => project.featured);

  return (
    <>
      <Motion.section
        className="page-section"
        id="home"
        aria-labelledby="home-heading"
        initial="visible"
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE_ENTER }}
      >
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="flex flex-col items-start">
            <h1 id="home-heading">{identity.fullName}</h1>
            <p className="mt-3 text-xl font-medium text-primary">
              {identity.headline}
            </p>
            <p className="mt-4 text-lg leading-relaxed text-text-paragraph">
              {/* TODO: review this sentence. It should read as "I build [what] for [whom]". */}
              I build AI design tools and OSINT tooling for creatives and researchers.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <NavLink to="/work" className="btn-primary">
                View work
              </NavLink>
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                Resume
              </a>
              <NavLink to="/contact" className="btn-secondary">
                Contact
              </NavLink>
            </div>
          </div>

          <div className="flex justify-center">
            <Motion.img
              src={HeroImage}
              alt={identity.fullName}
              className="max-h-88 w-full object-contain"
              loading="lazy"
              initial={{ opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_ENTER, delay: 0.08 }}
            />
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <span className="badge-label border-primary bg-primary/10 text-primary">
            Top 5 Hacktoberfest (i-CES 2025)
          </span>
          <span className="badge-label border-secondary bg-secondary/10 text-secondary">
            Top 5 Finalist Frogtoberfest 2026
          </span>
          <span className="badge-label border-secondary bg-secondary/10 text-secondary">
            Runner-Up CodeFest 2025
          </span>
        </div>
      </Motion.section>

      {currentRoles.length > 0 && (
        <Motion.section
          id="current-involvement"
          aria-labelledby="current-heading"
          className="page-section"
          initial="visible"
          whileInView="visible"
          viewport={viewport}
          variants={fadeUp}
        >
          <h2 id="current-heading">Current Involvement</h2>
          <div className="mt-4">
            <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {currentRoles.map((role) => (
                <Motion.article
                  key={`${role.role}-${role.organization}`}
                  className="card"
                  variants={fadeUp}
                >
                  <h4 className="flex flex-wrap items-center gap-3">
                    {role.role}
                    <span className="badge-label border-primary bg-primary/10 text-primary">
                      Current
                    </span>
                  </h4>
                  <p className="mt-3 text-base text-text-paragraph">
                    {role.organization}
                    {role.startDate && (
                      <span className="text-text-muted"> · {role.startDate}</span>
                    )}
                  </p>
                  {role.responsibilities && role.responsibilities.length > 0 && (
                    <ul className="mt-3 list-inside list-disc space-y-1 text-base text-text-paragraph">
                      {role.responsibilities.map((responsibility, index) => (
                        <li key={index}>{responsibility}</li>
                      ))}
                    </ul>
                  )}
                </Motion.article>
              ))}
            </StaggerGrid>
          </div>
        </Motion.section>
      )}

      {featuredProjects.length > 0 && (
        <Motion.section
          id="projects"
          aria-labelledby="projects-heading"
          className="page-section"
          initial="visible"
          whileInView="visible"
          viewport={viewport}
          variants={fadeUp}
        >
          <h2 id="projects-heading">Featured Projects</h2>
          <div className="mt-4">
            <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </StaggerGrid>
          </div>
          <div className="mt-6">
            <NavLink to="/work" className="link-arrow">
              View all projects
            </NavLink>
          </div>
        </Motion.section>
      )}

      <Motion.section
        id="contact-cta"
        aria-labelledby="contact-cta-heading"
        className="page-section"
        initial="visible"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <div className="rounded-lg border border-border bg-panel p-6 text-center">
          <h2 id="contact-cta-heading">Let&apos;s talk</h2>
          <p className="mt-2 text-base text-text-paragraph">
            Reach me by email or on GitHub and LinkedIn.
          </p>
          <div className="mt-4">
            <NavLink to="/contact" className="link-arrow">
              Contact me
            </NavLink>
          </div>
        </div>
      </Motion.section>
    </>
  );
};

export default Home;