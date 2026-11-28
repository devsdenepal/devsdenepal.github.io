import React from 'react';
import { motion as Motion } from 'framer-motion';
import { RiMapPin2Line } from 'react-icons/ri';
import { NavLink } from 'react-router-dom';
import TitleBox from '../components/TitleBox';
import HeroImage from '/assets/img.png';
import TechStack from '../components/TechStack';
import ProjectCard from '../components/ProjectCard';
import { StaggerGrid } from '../components/Motion';
import { fadeUp } from '../lib/motion';
import { EASE_ENTER, viewport } from '../lib/motion';
import identity from '../data/identity.json';
import experience from '../data/experience.json';
import projects from '../data/projects.json';

const Home = () => {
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
        initial="hidden"
        animate="visible"
        variants={fadeUp}
      >
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="flex flex-col items-start">
            <h1 id="home-heading">{identity.fullName}</h1>
            <p className="mt-3 text-xl font-medium text-primary">
              {identity.headline}
            </p>
            <p className="mt-4 text-lg leading-relaxed text-text-paragraph">
              {identity.bio}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-base text-text-muted">
              <span className="inline-flex items-center gap-2">
                <RiMapPin2Line size={14} className="shrink-0" />
                {identity.location}
              </span>
              <a
                href={identity.canonicalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary transition-colors duration-tactile ease-enter hover:text-primary-hover"
              >
                {new URL(identity.canonicalUrl).hostname}
              </a>
            </div>
          </div>

          <div className="flex justify-center">
            <Motion.img
              src={HeroImage}
              alt={identity.fullName}
              className="max-h-88 w-full object-contain"
              loading="lazy"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_ENTER, delay: 0.08 }}
            />
          </div>
        </div>
      </Motion.section>

      {currentRoles.length > 0 && (
        <Motion.section
          id="current-involvement"
          aria-labelledby="current-heading"
          className="page-section"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={fadeUp}
        >
          <TitleBox
            heading="Current Involvement"
            description="Where I focus my time right now"
          />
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
        </Motion.section>
      )}

      {featuredProjects.length > 0 && (
        <Motion.section
          id="projects"
          aria-labelledby="projects-heading"
          className="page-section"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={fadeUp}
        >
          <TitleBox
            heading="Featured Projects"
            description="Selected work across AI, OSINT, and security"
          />
          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </StaggerGrid>
          <div className="mt-8 text-center">
            <NavLink to="/work" className="link-arrow">
              View all projects
            </NavLink>
          </div>
        </Motion.section>
      )}

      <Motion.section
        id="tech-stack"
        aria-labelledby="tech-heading"
        className="page-section"
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <TitleBox
          heading="Tech Stack"
          description="Technologies I work with"
        />
        <TechStack />
      </Motion.section>

      <Motion.section
        id="more"
        aria-labelledby="more-heading"
        className="page-section text-center"
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <h2 id="more-heading">More on this site</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-6">
          <NavLink to="/about" className="link-arrow">About me</NavLink>
          <NavLink to="/work" className="link-arrow">View projects</NavLink>
        </div>
      </Motion.section>
    </>
  );
};

export default Home;