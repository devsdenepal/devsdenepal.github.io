import React from 'react';

const ResearchEntry = ({ research }) => {
  return (
    <article className="jobContainer" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.5rem', flexWrap: 'wrap' }}>
        <span
          style={{
            fontSize: 'var(--text-xs)',
            padding: '0.15rem 0.5rem',
            border: '1px solid',
            borderColor: 'var(--color-secondary)',
            borderRadius: 'var(--radius-full)',
            color: 'var(--color-secondary)',
            background: 'var(--color-secondary-wash)',
          }}
        >
          {research.publicationStatus}
        </span>
      </div>
      <h4 style={{ margin: 0, fontSize: 'var(--text-lg)', color: 'var(--color-ink)', lineHeight: 1.3 }}>
        {research.title}
      </h4>
      <div style={{ marginBottom: '1rem' }}>
        <h5 style={{ margin: '0 0 0.5rem 0', fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', fontFamily: 'var(--font-family-mono)' }}>
          Research question
        </h5>
        <p style={{ margin: 0, fontSize: 'var(--text-base)', color: 'var(--color-text-paragraph)', lineHeight: 1.55 }}>
          {research.researchQuestion}
        </p>
      </div>
      <div style={{ marginBottom: '1rem' }}>
        <h5 style={{ margin: '0 0 0.5rem 0', fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', fontFamily: 'var(--font-family-mono)' }}>
          Summary
        </h5>
        <p style={{ margin: 0, fontSize: 'var(--text-base)', color: 'var(--color-text-paragraph)', lineHeight: 1.55 }}>
          {research.summary}
        </p>
      </div>
      {research.methodology && (
        <div style={{ marginBottom: '1rem' }}>
          <h5 style={{ margin: '0 0 0.5rem 0', fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', fontFamily: 'var(--font-family-mono)' }}>
            Methodology
          </h5>
          <p style={{ margin: 0, fontSize: 'var(--text-base)', color: 'var(--color-text-paragraph)', lineHeight: 1.55 }}>
            {research.methodology}
          </p>
        </div>
      )}
      {research.findings && (
        <div style={{ marginBottom: '1rem' }}>
          <h5 style={{ margin: '0 0 0.5rem 0', fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', fontFamily: 'var(--font-family-mono)' }}>
            Findings
          </h5>
          <p style={{ margin: 0, fontSize: 'var(--text-base)', color: 'var(--color-text-paragraph)', lineHeight: 1.55 }}>
            {research.findings}
          </p>
        </div>
      )}
      {research.limitations && (
        <div style={{ marginBottom: '1rem' }}>
          <h5 style={{ margin: '0 0 0.5rem 0', fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', fontFamily: 'var(--font-family-mono)' }}>
            Limitations
          </h5>
          <p style={{ margin: 0, fontSize: 'var(--text-base)', color: 'var(--color-text-paragraph)', lineHeight: 1.55 }}>
            {research.limitations}
          </p>
        </div>
      )}
      {research.references && research.references.length > 0 && (
        <div style={{ marginBottom: '1rem' }}>
          <h5 style={{ margin: '0 0 0.5rem 0', fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', fontFamily: 'var(--font-family-mono)' }}>
            References
          </h5>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            {research.references.map((ref, i) => (
              <li key={i} style={{ marginBottom: '0.25rem' }}>
                <a
                  href={ref}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--color-primary)', textDecoration: 'none', fontSize: 'var(--text-sm)' }}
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
