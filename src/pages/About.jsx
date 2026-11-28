import React from 'react';
import { motion as Motion } from 'framer-motion';
import { StaggerGrid } from '../components/Motion';
import { fadeUp } from '../lib/motion';
import AchievementCard from '../components/AchievementCard';
import EventCard from '../components/EventCard';
import EducationTimeline from '../components/EducationTimeline';
import CredentialsArchive from '../components/CredentialsArchive';
import identity from '../data/identity.json';
import experience from '../data/experience.json';
import education from '../data/education.json';
import credentials from '../data/credentials.json';
import achievements from '../data/achievements.json';
import events from '../data/events.json';
import { useDocumentMeta } from '../lib/useDocumentMeta';

const AboutPage = () => {
  useDocumentMeta('About - Dev Gautam Kumar');

  // Group experience by organization, most recent role first within each org.
  const byOrg = new Map();
  experience.experiences.forEach((role) => {
    const group = byOrg.get(role.organization) || [];
    group.push(role);
    byOrg.set(role.organization, group);
  });
  byOrg.forEach((roles) => {
    roles.sort((a, b) => {
      const aStart = a.startDate || '';
      const bStart = b.startDate || '';
      return bStart.localeCompare(aStart);
    });
  });

  // Group skills by type (not by project category).
  const skillGroups = [
    { name: 'Languages', techs: ['Python', 'JavaScript', 'Bash'] },
    { name: 'Backend', techs: ['FastAPI', 'SQLite', 'Asyncio'] },
    { name: 'Frontend', techs: ['React', 'Fabric.js'] },
    { name: 'Security/OSINT', techs: ['DNS/DoH', 'ADB', 'OSINT methods'] },
    { name: 'Tools', techs: [] },
  ];

  const featuredAchievements = achievements.achievements.filter(
    (a) => a.featured
  );
  const featuredEvents = events.events.filter((e) => e.featured);

  return (
    <>
      <Motion.section
        className="page-section mb-12"
        aria-labelledby="about-intro"
        initial="visible"
        whileInView="visible"
        variants={fadeUp}
      >
        <h1 id="about-intro">{identity.fullName}</h1>
        <p className="mt-2 text-xl font-medium text-primary">
          {identity.headline}
        </p>
        <p className="mt-4 text-lg leading-relaxed text-text-paragraph">
          I build AI design tools and OSINT tooling for creatives and
          researchers. My work spans applied AI, open-source intelligence, and
          security research, with public projects and published writeups.
        </p>
        <p className="mt-4 flex items-center gap-2 text-base text-text-muted">
          {identity.location}
        </p>
      </Motion.section>

      {/* Experience grouped by organization */}
      <Motion.section
        className="page-section mb-12"
        aria-labelledby="experience-by-org"
        initial="visible"
        whileInView="visible"
        variants={fadeUp}
      >
        <h2 id="experience-by-org">Experience by organization</h2>
        <div className="mt-4 space-y-8">
          {[...byOrg.entries()].map(([organization, roles]) => (
            <section key={organization} aria-labelledby={organization.replace(/\s+/g, '-')}>
              <h3 id={organization.replace(/\s+/g, '-')} className="mb-3 text-lg font-semibold">
                {organization}
              </h3>
              <ul className="list-disc list-inside space-y-3 text-base text-text-paragraph">
                {roles.map((role) => (
                  <li key={`${role.role}-${role.startDate || ''}`}>
                    <span className="font-medium">{role.role}</span>{' '}
                    {role.startDate ? (
                      <span className="text-text-muted">({role.startDate})</span>
                    ) : (
                      <span className="text-primary">[TODO: date to be supplied]</span>
                    )}
                    {role.responsibilities && role.responsibilities.length > 0 && (
                      <>
                        <br />
                        <span className="text-text-muted">
                          {role.responsibilities.map((r, i) => (
                            <React.Fragment key={i}>
                              {r === 'Developing and maintaining frontend features for web applications' && (
                                <>
                                  <span className="text-primary">[TODO: this describes developer work, not PM work - review]</span> {' '}
                                </>
                              )}
                              {r}
                              {i < role.responsibilities.length - 1 && ' '}
                            </React.Fragment>
                          ))}
                        </span>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Motion.section>

      {/* Grouped skills */}
      <Motion.section
        className="page-section mb-12"
        aria-labelledby="skills-heading"
        initial="visible"
        whileInView="visible"
        variants={fadeUp}
      >
        <h2 id="skills-heading">Skills</h2>
        <div className="mt-4 space-y-6">
          {[...skillGroups.entries()].map(([category, techs]) => (
            <section key={category} aria-labelledby={`skills-${category.replace(/\s+/g, '-')}`}>
              <h3 id={`skills-${category.replace(/\s+/g, '-')}`} className="mb-2 font-medium">
                {category}
              </h3>
              <p className="text-base text-text-paragraph">
                {techs.join(', ')}.
              </p>
            </section>
          ))}
        </div>
      </Motion.section>

      {/* Recognition */}
      {featuredAchievements.length > 0 && (
        <Motion.section
          className="page-section mb-12"
          aria-labelledby="recognition-heading"
          initial="visible"
          whileInView="visible"
          variants={fadeUp}
        >
          <h2 id="recognition-heading">Recognition</h2>
          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {featuredAchievements.map((a) => (
              <AchievementCard key={a.name} achievement={a} />
            ))}
          </StaggerGrid>
        </Motion.section>
      )}

      {/* Events */}
      {featuredEvents.length > 0 && (
        <Motion.section
          className="page-section mb-12"
          aria-labelledby="events-heading"
          initial="visible"
          whileInView="visible"
          variants={fadeUp}
        >
          <h2 id="events-heading">Events and community</h2>
          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {featuredEvents.map((e) => (
              <EventCard key={e.name} event={e} />
            ))}
          </StaggerGrid>
        </Motion.section>
      )}

      <CredentialsArchive data={credentials.credentials} />
      <EducationTimeline data={education.education} />
    </>
  );
};

export default AboutPage;
