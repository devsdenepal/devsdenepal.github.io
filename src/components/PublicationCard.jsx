import React from 'react';

const PublicationCard = ({ publication }) => {
  const date = publication.publicationDate
    ? new Date(publication.publicationDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : 'Date not verified';

  return (
    <article className="jobContainer" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.5rem', flexWrap: 'wrap' }}>
        <span
          style={{
            fontSize: '0.7rem',
            padding: '0.15rem 0.5rem',
            border: '1px solid',
            borderColor: '#13B0F5',
            borderRadius: '9999px',
            color: '#13B0F5',
            background: '#0b1a26',
            textTransform: 'uppercase',
            letterSpacing: '0.05rem',
          }}
        >
          {publication.verificationStatus.replace('_', ' ')}
        </span>
        <time style={{ fontSize: '0.75rem', color: '#7a7f8a' }}>{date}</time>
      </div>
      <h4 style={{ margin: 0, fontSize: '1.125rem', color: '#f4f5f7', lineHeight: 1.3 }}>
        {publication.title}
      </h4>
      <p style={{ margin: '0 0 1rem 0', fontSize: '0.9rem', color: '#c4c8d0', lineHeight: 1.55 }}>
        {publication.summary}
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
        {(publication.relatedTechnologies || []).slice(0, 5).map((tech) => (
          <span
            key={tech}
            style={{
              fontSize: '0.7rem',
              padding: '0.15rem 0.5rem',
              border: '1px solid #282a30',
              borderRadius: '9999px',
              color: '#c4c8d0',
              background: '#131418',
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
            color: '#13B0F5',
            textDecoration: 'none',
            fontSize: '0.85rem',
            fontWeight: 500,
          }}
        >
          Read on {publication.platform} →
        </a>
      </div>
      {publication.note && (
        <p style={{ marginTop: '0.75rem', fontSize: '0.75rem', color: '#7a7f8a', fontStyle: 'italic' }}>
          {publication.note}
        </p>
      )}
    </article>
  );
};

export default PublicationCard;
