import React from 'react';
import { RiMapPin2Line } from 'react-icons/ri';
import { Col, Row, Container } from 'react-bootstrap';
import TitleBox from '../components/TitleBox';
import HeroImage from '/assets/img.png';
import TechStack from '../components/TechStack';
import ProjectCard from '../components/ProjectCard';
import identity from '../data/identity.json';
import experience from '../data/experience.json';
import projects from '../data/projects.json';

const Home = () => {
  const currentRoles = experience.experiences.filter(
    (role) => role.status === 'current'
  );
  const featuredProjects = projects.projects.filter((p) => p.featured);

  return (
    <>
      {/* Hero / Identity section — clear professional identity first */}
      <section className="page-section" id="home" aria-labelledby="home-heading">
        <Row className="align-items-center">
          <Col
            lg={6}
            className="d-flex flex-column justify-content-center align-items-start"
            data-aos="fade-right">
            <div className="section-kicker">
              {identity.username}
            </div>
            <h1 id="home-heading">
              {identity.fullName}
            </h1>
            <p className="text-accent" style={{ fontSize: '1.25rem', fontWeight: 500, marginBottom: '1.5rem' }}>
              {identity.headline}
            </p>
            <p className="mt-3" style={{ fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '2rem' }}>
              {identity.bio}
            </p>
            <div className="mt-4 d-flex gap-3 align-items-center" style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <RiMapPin2Line size={14} style={{ marginTop: '1px' }} />
              {identity.location}
              <a
                href={identity.canonicalUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--color-primary)', textDecoration: 'none' }}
              >
                → {new URL(identity.canonicalUrl).hostname}
              </a>
            </div>
          </Col>
          <Col
            lg={6}
            className="d-flex justify-content-center align-items-center"
            data-aos="fade-left">
            <img
              src={HeroImage}
              alt={identity.fullName}
              className="img-fluid"
              style={{ maxHeight: '350px', objectFit: 'contain' }}
            />
          </Col>
        </Row>
      </section>

      {/* Current professional involvement */}
      {currentRoles.length > 0 && (
        <section id="current-involvement" aria-labelledby="current-heading" className="mb-5 page-section">
          <TitleBox
            heading="Current Involvement"
            description="Where I focus my time right now"
          />
          <div className="row gy-4">
            {currentRoles.map((role) => (
              <Col key={role.role} lg={6} md={12}>
                <div className="jobContainer">
                  <h4>
                    {role.role}
                    <span className="status-current" style={{ marginLeft: '0.5rem', fontSize: '0.85rem' }}>Current</span>
                  </h4>
                  <p className="mb-2">
                    {role.organization}
                    {role.startDate && <span className="text-muted" style={{ marginLeft: '0.5rem' }}>· {role.startDate}</span>}
                  </p>
                  {role.responsibilities && role.responsibilities.length > 0 && (
                    <ul className="mb-0">
                      {role.responsibilities.map((responsibility, i) => (
                        <li key={i}>{responsibility}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </Col>
            ))}
          </div>
        </section>
      )}

      {/* Featured projects */}
      {featuredProjects.length > 0 && (
        <section id="projects" aria-labelledby="projects-heading" className="page-section">
          <TitleBox
            heading="Featured Projects"
            description="A curated selection of strong work"
          />
          <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
          <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
            <a
              href="/projects"
              className="explore-link"
            >
              View all projects →
            </a>
          </div>
        </section>
      )}

      {/* Tech stack */}
      <section id="tech-stack" aria-labelledby="tech-heading" className="page-section">
        <TitleBox
          heading="Tech Stack"
          description="Technologies I work with"
        />
        <Container>
          <TechStack />
        </Container>
      </section>

      {/* Navigation into the wider archive */}
      <section id="explore" aria-labelledby="explore-heading" className="page-section" style={{ textAlign: 'center', marginTop: '4rem' }}>
        <h2 id="explore-heading">Explore further</h2>
        <div className="d-flex justify-content-center gap-4 flex-wrap" style={{ marginTop: '2rem' }}>
          <a
            href="/about"
            className="explore-link"
          >
            About me
          </a>
          <a
            href="/projects"
            className="explore-link"
          >
            View projects
          </a>
        </div>
      </section>
    </>
  );
};

export default Home;
