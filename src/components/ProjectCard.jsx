import React from 'react';

const statusVariant = {
  product: { label: 'Product', color: 'var(--color-primary)', bg: 'var(--color-primary-wash)' },
  public: { label: 'Public', color: 'var(--color-secondary)', bg: 'var(--color-secondary-wash)' },
};

const ProjectCard = ({ project }) => {
  const variant = statusVariant[project.status] || statusVariant.public;
  const techList = (project.technologies || []).slice(0, 6);

  return (
    <article className="jobContainer" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <h4 style={{ margin: 0, fontSize: 'var(--text-lg)', fontFamily: 'var(--font-family-heading)' }}>{project.name}</h4>
        <span
          style={{
            fontSize: 'var(--text-xs)',
            padding: '0.15rem 0.5rem',
            border: '1px solid',
            borderColor: variant.color,
            borderRadius: 'var(--radius-full)',
            color: variant.color,
            background: variant.bg,
          }}
        >
          {variant.label}
        </span>
      </div>
      <p style={{ margin: 0, fontSize: 'var(--text-base)', color: 'var(--color-text-paragraph)', lineHeight: 1.55 }}>
        {project.shortDescription}
      </p>
      {project.note && (
        <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', fontStyle: 'italic' }}>
          {project.note}
        </p>
      )}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: 'auto' }}>
        {techList.map((tech) => (
          <span
            key={tech}
            style={{
              fontSize: 'var(--text-xs)',
              padding: '0.2rem 0.5rem',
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
            fontSize: 'var(--text-sm)',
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
            fontSize: 'var(--text-sm)',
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
