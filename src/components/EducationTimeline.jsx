import React from 'react';
import { RiMapPin2Line } from 'react-icons/ri';

const EducationTimeline = ({ data }) => {
  const current = data.filter((item) => item.status === 'current');
  const completed = data.filter((item) => item.status === 'completed');

  const renderItem = (item) => (
    <article key={item.institution + item.qualification} className="jobContainer">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.5rem' }}>
        <h4 style={{ margin: 0 }}>{item.qualification}</h4>
        {item.status === 'current' && (
          <span className="status-current" style={{ fontSize: 'var(--text-sm)' }}>Current</span>
        )}
      </div>
      <h5 style={{ margin: '0 0 0.25rem 0' }}>{item.institution}</h5>
      <p className="text-muted" style={{ margin: '0 0 0.75rem 0', fontSize: 'var(--text-base)' }}>
        {item.academicStage && <span>{item.academicStage} · </span>}
        {item.program && <span>{item.program}</span>}
      </p>
      <p style={{ margin: '0 0 0.75rem 0', fontSize: 'var(--text-base)', color: 'var(--color-text-paragraph)' }}>
        {item.startDate && item.endDate ? (
          <span>{item.startDate} – {item.endDate}</span>
        ) : item.startDate ? (
          <span>{item.startDate} – Present</span>
        ) : null}
      </p>
      {item.location && (
        <p style={{ margin: '0 0 0.75rem 0', fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <RiMapPin2Line size={14} />
          {item.location}
        </p>
      )}
      {item.description && (
        <p style={{ margin: '0 0 1rem 0', fontSize: 'var(--text-base)', color: 'var(--color-text-paragraph)' }}>
          {item.description}
        </p>
      )}
    </article>
  );

  const renderSection = (title, items) => {
    if (items.length === 0) return null;
    return (
      <section className="page-section" aria-labelledby={title.toLowerCase().replace(/\s+/g, '-')}>
        <h3 id={title.toLowerCase().replace(/\s+/g, '-')}>{title}</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {items.map(renderItem)}
        </div>
      </section>
    );
  };

  return (
    <div>
      {renderSection('Current Education', current)}
      {renderSection('Completed Education', completed)}
    </div>
  );
};

export default EducationTimeline;
