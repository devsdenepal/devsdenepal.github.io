import React from 'react';

const PublicationCard = ({ publication }) => {
  const date = publication.publicationDate
    ? new Date(publication.publicationDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : 'Undated';

  return (
    <article className="jobContainer" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', height: '100%' }}>
      <time style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{date}</time>
      <h4 style={{ margin: 0, fontSize: 'var(--text-lg)', color: 'var(--color-ink)', lineHeight: 1.3 }}>
        {publication.title}
      </h4>
      <p style={{ margin: '0 0 1rem 0', fontSize: 'var(--text-base)', color: 'var(--color-text-paragraph)', lineHeight: 1.55 }}>
        {publication.summary}
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
        {(publication.relatedTechnologies || []).slice(0, 5).map((tech) => (
          <span
            key={tech}
            style={{
              fontSize: 'var(--text-xs)',
              padding: '0.15rem 0.5rem',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-full)',
              color: 'var(--color-text-paragraph)',
              background: 'var(--color-panel)',
            }}
          >
            {tech}
          </span>
        ))}
      </div>
      <div style={{ marginTop: 'auto' }}>
        <a
          href={publication.originalUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: 'var(--color-primary)',
            textDecoration: 'none',
            fontSize: 'var(--text-sm)',
            fontWeight: 500,
          }}
        >
          Read on {publication.platform} →
        </a>
      </div>
      {publication.note && (
        <p style={{ marginTop: '0.75rem', fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', fontStyle: 'italic' }}>
          {publication.note}
        </p>
      )}
    </article>
  );
};

export default PublicationCard;
