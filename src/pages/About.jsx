import React from 'react';
import { RiMapPin2Line } from 'react-icons/ri';
import { Container } from 'react-bootstrap';
import TitleBox from '../components/TitleBox';
import Workexperience from '../components/Workxperience';
import EducationTimeline from '../components/EducationTimeline';
import CredentialsArchive from '../components/CredentialsArchive';
import identity from '../data/identity.json';
import experience from '../data/experience.json';
import education from '../data/education.json';
import credentials from '../data/credentials.json';
import Layout from '../components/Layout';

const AboutPage = () => {
  const currentRoles = experience.experiences.filter(
    (role) => role.status === 'current'
  );

  return (
    <Layout>
      <Container>
        <TitleBox heading="About Me" />
        <section aria-labelledby="about-intro" className="mb-5">
          <h2 id="about-intro">{identity.fullName}</h2>
          <p className="text-accent" style={{ fontSize: 'var(--text-xl)', fontWeight: 500, marginBottom: '1rem' }}>
            {identity.headline}
          </p>
          <p className="mt-3" style={{ fontSize: 'var(--text-lg)', lineHeight: '1.6' }}>
            {identity.bio}
          </p>
          <div className="mt-3" style={{ fontSize: 'var(--text-base)', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <RiMapPin2Line size={14} style={{ marginTop: '1px' }} />
            {identity.location}
          </div>
        </section>
        <section aria-labelledby="experience-summary" className="mb-4">
          <h3 id="experience-summary">Professional experience at a glance</h3>
          <p className="mt-2" style={{ fontSize: 'var(--text-base)', lineHeight: '1.6' }}>
            {identity.fullName} currently holds{' '}
            {currentRoles.map((role, i) => (
              <span key={i} style={{ fontWeight: 500 }}>
                {role.role} at {role.organization}
                {i < currentRoles.length - 1 ? ', ' : ''}
              </span>
            ))}. Previous experience spans community technology leadership, DevOps,
            and content development. Full details below.
          </p>
        </section>
        <div className='mt-4'>
          <TitleBox heading="Professional Experience" />
          <Workexperience data={experience.experiences} />
        </div>

        <EducationTimeline data={education.education} />
        <CredentialsArchive data={credentials.credentials} />
      </Container>
    </Layout>
  );
}
export default AboutPage;
