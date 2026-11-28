import React from 'react';

const OrganizationCard = ({ org }) => {
  const verifiedColor = org.verificationStatus === 'independently_verified' ? 'var(--color-primary)' : 'var(--color-text-muted)';
  const verifiedBg = org.verificationStatus === 'independently_verified' ? 'var(--color-primary-wash)' : 'var(--color-panel)';

  return (
    <article className="jobContainer" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <h4 style={{ margin: 0, fontSize: '1.125rem' }}>{org.name}</h4>
        <span
          style={{
            fontSize: '0.7rem',
            padding: '0.15rem 0.5rem',
            border: '1px solid',
            borderColor: verifiedColor,
            borderRadius: '9999px',
            color: verifiedColor,
            background: verifiedBg,
            textTransform: 'uppercase',
            letterSpacing: '0.05rem',
          }}
        >
          {org.verificationStatus.replace('_', ' ')}
        </span>
      </div>
      <p style={{ margin: '0 0 0.75rem 0', fontSize: '0.9rem', color: 'var(--color-text-paragraph)', lineHeight: 1.55 }}>
        {org.description}
      </p>
      {org.organizationType && (
        <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
          {org.organizationType}
        </p>
      )}
      {org.location && (
        <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.85rem', color: 'var(--color-text-paragraph)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          📍 {org.location}
        </p>
      )}
      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {org.relatedRoles && org.relatedRoles.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {org.relatedRoles.map((role, i) => (
              <span
                key={i}
                style={{
                  fontSize: '0.75rem',
                  padding: '0.2rem 0.5rem',
                  border: '1px solid var(--color-border)',
                  borderRadius: '9999px',
                  color: 'var(--color-text-paragraph)',
                  background: 'var(--color-panel)',
                }}
              >
                {role}
              </span>
            ))}
          </div>
        )}
        {org.website && (
          <a
            href={org.website}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: 'var(--color-primary)',
              textDecoration: 'none',
              fontSize: '0.85rem',
              fontWeight: 500,
            }}
          >
            Website →
          </a>
        )}
        {org.socialLinks && org.socialLinks.github && (
          <a
            href={org.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              marginTop: '0.25rem',
              color: 'var(--color-primary)',
              textDecoration: 'none',
              fontSize: '0.85rem',
              fontWeight: 500,
            }}
          >
            GitHub →
          </a>
        )}
      </div>
    </article>
  );
};

export default OrganizationCard;
