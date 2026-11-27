import React from 'react';
import { Badge } from 'react-bootstrap';

const Workexperience = ({ data }) => {
  const currentRoles = data.filter((role) => role.status === 'current');
  const pastRoles = data.filter((role) => role.status === 'historical');

  const renderRole = (job) => (
    <article key={job.role + job.organization} className="jobContainer" data-aos="fade-up">
      <h4>
        {job.role}
        {job.status === 'current' && <Badge variant="success" className="ms-2">Current</Badge>}
      </h4>
      <p className="mb-1">
        {job.organization}
        {job.startDate && <span className="text-muted"> · {job.startDate}</span>}
        {job.endDate && <span className="text-muted"> – {job.endDate}</span>}
        {!job.startDate && <span className="text-muted"> · dates not verified</span>}
      </p>
      {job.note && (
        <p className="text-muted mb-2" style={{ fontSize: '0.85rem' }}>
          {job.note}
        </p>
      )}
      {job.responsibilities && job.responsibilities.length > 0 && (
        <ul className="mb-0">
          {job.responsibilities.map((responsibility, i) => (
            <li key={i}>{responsibility}</li>
          ))}
        </ul>
      )}
    </article>
  );

  const renderSection = (title, roles) => {
    if (roles.length === 0) return null;
    const sectionId = title.toLowerCase().replace(/\s+/g, '-');
    return (
      <section aria-labelledby={sectionId} className="mb-4">
        <h3 id={sectionId}>{title}</h3>
        {roles.map(renderRole)}
      </section>
    );
  };

  return (
    <div className="mb-4">
      {renderSection('Current Roles', currentRoles)}
      {renderSection('Previous Experience', pastRoles)}
    </div>
  );
}

export default Workexperience;
