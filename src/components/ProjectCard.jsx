import React from 'react';

// Editorial project card that emphasizes description and engineering decisions
// rather than a generic thumbnail-first grid.
const ProjectCard = ({ project }) => {
  const statusVariant = {
    public: { label: 'Public', color: '#13B0F5', bg: '#0b1a26' },
    described: { label: 'Described', color: '#13B0F5', bg: '#0b1a26' },
    listed: { label: 'Listed', color: '#7a7f8a', bg: '#131418' },
    under_development: { label: 'Under development', color: '#E70FAA', bg: '#1b0a1a' },
    prototype: { label: 'Prototype', color: '#E70FAA', bg: '#1b0a1a' },
    experimental: { label: 'Experimental', color: '#7a7f8a', bg: '#131418' },
    archived: { label: 'Archived', color: '#7a7f8a', bg: '#131418' },
    product: { label: 'Product', color: '#13B0F5', bg: '#0b1a26' },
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
      <p style={{ margin: 0, fontSize: '0.95rem', color: '#c4c8d0', lineHeight: 1.55 }}>
        {project.shortDescription}
      </p>
      {project.note && (
        <p style={{ margin: 0, fontSize: '0.8rem', color: '#7a7f8a', fontStyle: 'italic' }}>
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
            color: '#13B0F5',
            textDecoration: 'none',
            fontSize: '0.85rem',
            fontWeight: 500,
          }}
        >
          Repository →
        </a>
      )}
    </article>
  );
};

export default ProjectCard;
