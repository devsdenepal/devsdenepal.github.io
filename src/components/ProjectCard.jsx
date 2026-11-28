import React from 'react';

// Editorial project card that emphasizes description and engineering decisions
// rather than a generic thumbnail-first grid.
const ProjectCard = ({ project }) => {
  const statusVariant = {
    public: { label: 'Public', color: 'var(--color-primary)', bg: 'var(--color-primary-wash)' },
    described: { label: 'Described', color: 'var(--color-primary)', bg: 'var(--color-primary-wash)' },
    listed: { label: 'Listed', color: 'var(--color-text-muted)', bg: 'var(--color-panel)' },
    under_development: { label: 'Under development', color: 'var(--color-secondary)', bg: 'var(--color-secondary-wash)' },
    prototype: { label: 'Prototype', color: 'var(--color-secondary)', bg: 'var(--color-secondary-wash)' },
    experimental: { label: 'Experimental', color: 'var(--color-text-muted)', bg: 'var(--color-panel)' },
    archived: { label: 'Archived', color: 'var(--color-text-muted)', bg: 'var(--color-panel)' },
    product: { label: 'Product', color: 'var(--color-primary)', bg: 'var(--color-primary-wash)' },
  };

  const variant = statusVariant[project.status] || statusVariant.listed;
  const techList = (project.technologies || []).slice(0, 6);

  return (
    <article className="jobContainer" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <h4 style={{ margin: 0, fontSize: '1.125rem' }}>{project.name}</h4>
        <span
          style={{
            fontSize: '0.7rem',
            padding: '0.15rem 0.5rem',
            border: '1px solid',
            borderColor: variant.color,
            borderRadius: '9999px',
            color: variant.color,
            background: variant.bg,
            textTransform: 'uppercase',
            letterSpacing: '0.05rem',
          }}
        >
          {variant.label}
        </span>
      </div>
      <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--color-text-paragraph)', lineHeight: 1.55 }}>
        {project.shortDescription}
      </p>
      {project.note && (
        <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--color-text-muted)', fontStyle: 'italic' }}>
          {project.note}
        </p>
      )}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: 'auto' }}>
        {techList.map((tech) => (
          <span
            key={tech}
            style={{
              fontSize: '0.75rem',
              padding: '0.2rem 0.5rem',
              border: '1px solid var(--color-border)',
              borderRadius: '9999px',
              color: 'var(--color-text-paragraph)',
              background: 'var(--color-panel)',
            }}
          >
            {tech}
          </span>
        ))}
      </div>
      {project.repositoryUrl && (
        <a
          href={project.repositoryUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            marginTop: '0.75rem',
            color: 'var(--color-primary)',
            textDecoration: 'none',
            fontSize: '0.85rem',
            fontWeight: 500,
          }}
        >
          Repository →
        </a>
      )}
      {project.documentationUrl && (
        <a
          href={project.documentationUrl}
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
          Read more →
        </a>
      )}
    </article>
  );
};

export default ProjectCard;
