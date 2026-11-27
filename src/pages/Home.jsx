import React from 'react';
import { Col, Row, Container } from 'react-bootstrap';
import TitleBox from '../components/TitleBox';
import HeroImage from '/assets/img.png';
import TechStack from '../components/TechStack';
import ProjectList from '../components/ProjectList';
import identity from '../data/identity.json';

const Home = () => {
  return (
    <>
      <section role="individual" id="home">
        <Row className="align-items-center">
          <Col
            lg={6}
            className="d-flex flex-column justify-content-center align-items-start"
            data-aos="fade-right">
            <span className="text-gradient" style={{ fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '0.1rem' }}>
              {identity.username}
            </span>
            <h1>
              {identity.fullName}<br />
              <span className="text-gradient" style={{ fontSize: '1.25rem', fontWeight: 500 }}>{identity.headline}</span>
            </h1>
            <p className="mt-3" style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>
              {identity.bio}
            </p>
            <div className="mt-4 d-flex gap-3 align-items-center" style={{ fontSize: '0.95rem', color: '#666666' }}>
              <span>📍 {identity.location}</span>
              <a
                href={identity.canonicalUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#13B0F5', textDecoration: 'none' }}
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
      <section role='individual' id='tech-stack'>
        <TitleBox
          heading="My Tech Stack"
          description="Technologies I've been working with recently"
        />
        <Container>
          <TechStack />
        </Container>
      </section>
      <section role='individual' id='projects'>
        <TitleBox
          heading="My Projects"
          description="A selection of my recent work"
        />
        <Container>
          <ProjectList />
        </Container>
      </section>
    </>
  );
};

export default Home;
