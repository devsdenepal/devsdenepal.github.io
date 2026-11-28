import React from 'react';
import { RiMapPin2Line } from 'react-icons/ri';
import TitleBox from '../components/TitleBox';
import Workexperience from '../components/Workxperience';
import EducationTimeline from '../components/EducationTimeline';
import CredentialsArchive from '../components/CredentialsArchive';
import identity from '../data/identity.json';
import experience from '../data/experience.json';
import education from '../data/education.json';
import credentials from '../data/credentials.json';
import { useDocumentMeta } from '../lib/useDocumentMeta';

const AboutPage = () => {
  useDocumentMeta('About — Dev Gautam Kumar');
  const currentRoles = experience.experiences.filter(
    (role) => role.status === 'current'
  );

  return (
    <>
      <TitleBox heading="About Me" />

      <section aria-labelledby="about-intro" className="mb-12">
        <h2 id="about-intro">{identity.fullName}</h2>
        <p className="mt-2 text-xl font-medium text-primary">
          {identity.headline}
        </p>
        <p className="mt-4 text-lg leading-relaxed text-text-paragraph">
          {identity.bio}
        </p>
        <p className="mt-4 flex items-center gap-2 text-base text-text-muted">
          <RiMapPin2Line size={14} className="shrink-0" />
          {identity.location}
        </p>
      </section>

      <section aria-labelledby="experience-summary" className="mb-12">
        <h3 id="experience-summary">Professional experience at a glance</h3>
        <p className="mt-4 text-base leading-relaxed text-text-paragraph">
          {identity.fullName} currently holds{' '}
          {currentRoles.map((role, index) => (
            <span key={`${role.role}-${role.organization}`} className="font-medium text-text-paragraph">
              {role.role} at {role.organization}
              {index < currentRoles.length - 1 ? ', ' : ''}
            </span>
          ))}. Previous experience spans community technology leadership, DevOps,
          and content development. Full details below.
        </p>
      </section>

      <section aria-labelledby="professional-experience" className="mb-8">
        <TitleBox heading="Professional Experience" />
        <Workexperience data={experience.experiences} />
      </section>

      <EducationTimeline data={education.education} />
      <CredentialsArchive data={credentials.credentials} />
    </>
  );
};

export default AboutPage;
