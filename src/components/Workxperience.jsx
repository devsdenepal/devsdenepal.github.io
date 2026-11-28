import React from 'react';
import { motion as Motion } from 'framer-motion';
import { StaggerGrid } from './Motion';
import { fadeUp } from '../lib/motion';

const RoleCard = ({ job }) => (
  <Motion.article className="card" variants={fadeUp}>
    <h4 className="flex flex-wrap items-center gap-3">
      {job.role}
      {job.status === 'current' && (
        <span className="badge-label border-primary bg-primary/10 text-primary">Current</span>
      )}
    </h4>

    <p className="mb-2 text-base text-text-paragraph">
      {job.organization}
      {job.startDate && <span className="text-text-muted"> · {job.startDate}</span>}
      {job.endDate && <span className="text-text-muted"> – {job.endDate}</span>}
    </p>

    {job.note && <p className="mb-3 text-sm text-text-muted">{job.note}</p>}

    {job.responsibilities && job.responsibilities.length > 0 && (
      <ul className="list-inside list-disc space-y-1 text-base text-text-paragraph">
        {job.responsibilities.map((responsibility, i) => (
          <li key={i}>{responsibility}</li>
        ))}
      </ul>
    )}
  </Motion.article>
);

const Workexperience = ({ data }) => {
  const currentRoles = data.filter((role) => role.status === 'current');
  const pastRoles = data.filter((role) => role.status === 'historical');

  const renderSection = (title, roles) => {
    if (roles.length === 0) return null;
    const sectionId = title.toLowerCase().replace(/\s+/g, '-');
    return (
      <section key={sectionId} aria-labelledby={sectionId} className="mb-8">
        <h3 id={sectionId} className="mb-4">{title}</h3>
        <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {roles.map((role) => (
            <RoleCard key={role.role + role.organization} job={role} />
          ))}
        </StaggerGrid>
      </section>
    );
  };

  return (
    <div className="mb-8">
      {renderSection('Current Roles', currentRoles)}
      {renderSection('Previous Experience', pastRoles)}
    </div>
  );
};

export default Workexperience;
