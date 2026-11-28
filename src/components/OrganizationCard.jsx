import React from 'react';
import { RiMapPin2Line } from 'react-icons/ri';

const OrganizationCard = ({ org }) => {
  return (
    <article className="jobContainer" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%' }}>
      <h4 style={{ margin: 0, fontSize: 'var(--text-lg)' }}>{org.name}</h4>
      <p style={{ margin: '0 0 0.75rem 0', fontSize: 'var(--text-base)', color: 'var(--color-text-paragraph)', lineHeight: 1.55 }}>
        {org.description}
      </p>
      {org.organizationType && (
        <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>
          {org.organizationType}
        </p>
      )}
      {org.location && (
        <p style={{ margin: '0.5rem 0 0 0', fontSize: 'var(--text-sm)', color: 'var(--color-text-paragraph)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <RiMapPin2Line size={14} /> {org.location}
        </p>
      )}
      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {org.relatedRoles && org.relatedRoles.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {org.relatedRoles.map((role, i) => (
              <span
                key={i}
                style={{
                  fontSize: 'var(--text-xs)',
                  padding: '0.2rem 0.5rem',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-full)',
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
              fontSize: 'var(--text-sm)',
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
              fontSize: 'var(--text-sm)',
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
