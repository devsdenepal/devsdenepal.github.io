import React from 'react';

const ResearchEntry = ({ research }) => {
  return (
    <article className="jobContainer" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.5rem', flexWrap: 'wrap' }}>
        <span
          style={{
            fontSize: '0.7rem',
            padding: '0.15rem 0.5rem',
            border: '1px solid',
            borderColor: 'var(--color-secondary)',
            borderRadius: '9999px',
            color: 'var(--color-secondary)',
            background: 'var(--color-secondary-wash)',
            textTransform: 'uppercase',
            letterSpacing: '0.05rem',
          }}
        >
          {research.publicationStatus}
        </span>
        <span
          style={{
            fontSize: '0.7rem',
            padding: '0.15rem 0.5rem',
            border: '1px solid',
            borderColor: 'var(--color-primary)',
            borderRadius: '9999px',
            color: 'var(--color-primary)',
            background: 'var(--color-primary-wash)',
            textTransform: 'uppercase',
            letterSpacing: '0.05rem',
          }}
        >
          {research.verificationStatus.replace('_', ' ')}
        </span>
      </div>
      <h4 style={{ margin: 0, fontSize: '1.125rem', color: 'var(--color-ink)', lineHeight: 1.3 }}>
        {research.title}
      </h4>
      <div style={{ marginBottom: '1rem' }}>
        <h5 style={{ margin: '0 0 0.5rem 0', fontSize: '0.85rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05rem' }}>
          Research question
        </h5>
        <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-text-paragraph)', lineHeight: 1.55 }}>
          {research.researchQuestion}
        </p>
      </div>
      <div style={{ marginBottom: '1rem' }}>
        <h5 style={{ margin: '0 0 0.5rem 0', fontSize: '0.85rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05rem' }}>
          Summary
        </h5>
        <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-text-paragraph)', lineHeight: 1.55 }}>
          {research.summary}
        </p>
      </div>
      {research.methodology && (
        <div style={{ marginBottom: '1rem' }}>
          <h5 style={{ margin: '0 0 0.5rem 0', fontSize: '0.85rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05rem' }}>
            Methodology
          </h5>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-text-paragraph)', lineHeight: 1.55 }}>
            {research.methodology}
          </p>
        </div>
      )}
      {research.findings && (
        <div style={{ marginBottom: '1rem' }}>
          <h5 style={{ margin: '0 0 0.5rem 0', fontSize: '0.85rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05rem' }}>
            Findings
          </h5>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-text-paragraph)', lineHeight: 1.55 }}>
            {research.findings}
          </p>
        </div>
      )}
      {research.limitations && (
        <div style={{ marginBottom: '1rem' }}>
          <h5 style={{ margin: '0 0 0.5rem 0', fontSize: '0.85rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05rem' }}>
            Limitations
          </h5>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-text-paragraph)', lineHeight: 1.55 }}>
            {research.limitations}
          </p>
        </div>
      )}
      {research.references && research.references.length > 0 && (
        <div style={{ marginBottom: '1rem' }}>
          <h5 style={{ margin: '0 0 0.5rem 0', fontSize: '0.85rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05rem' }}>
            References
          </h5>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            {research.references.map((ref, i) => (
              <li key={i} style={{ marginBottom: '0.25rem' }}>
                <a
                  href={ref}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--color-primary)', textDecoration: 'none', fontSize: '0.85rem' }}
                >
                  {ref}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
};

export default ResearchEntry;
