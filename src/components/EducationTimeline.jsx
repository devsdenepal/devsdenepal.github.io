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
          <span className="status-current" style={{ fontSize: '0.85rem' }}>Current</span>
        )}
      </div>
      <h5 style={{ margin: '0 0 0.25rem 0' }}>{item.institution}</h5>
      <p className="text-muted" style={{ margin: '0 0 0.75rem 0', fontSize: '0.9rem' }}>
        {item.academicStage && <span>{item.academicStage} · </span>}
        {item.program && <span>{item.program}</span>}
      </p>
      <p style={{ margin: '0 0 0.75rem 0', fontSize: '0.95rem', color: 'var(--color-text-paragraph)' }}>
        {item.startDate && item.endDate ? (
          <span>{item.startDate} – {item.endDate}</span>
        ) : item.startDate ? (
          <span>{item.startDate} – Present</span>
        ) : null}
      </p>
      {item.location && (
        <p style={{ margin: '0 0 0.75rem 0', fontSize: '0.85rem', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <RiMapPin2Line size={14} />
          {item.location}
        </p>
      )}
      {item.description && (
        <p style={{ margin: '0 0 1rem 0', fontSize: '0.9rem', color: 'var(--color-text-paragraph)' }}>
          {item.description}
        </p>
      )}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <span
          style={{
            fontSize: '0.75rem',
            padding: '0.2rem 0.5rem',
            border: '1px solid var(--color-border)',
            borderRadius: '9999px',
            color: 'var(--color-text-muted)',
            background: item.verificationStatus === 'independently_verified' ? 'var(--color-primary-wash)' : 'var(--color-panel)',
          }}
        >
          {item.verificationStatus.replace('_', ' ')}
        </span>
      </div>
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
