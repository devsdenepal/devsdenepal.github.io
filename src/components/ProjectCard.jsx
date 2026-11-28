import React from 'react';
import { motion as Motion } from 'framer-motion';
import { fadeUp } from '../lib/motion';

const statusVariant = {
  product: 'border-primary bg-primary/10 text-primary',
  public: 'border-secondary bg-secondary/10 text-secondary',
};

const ProjectCard = ({ project }) => (
  <Motion.article className="card flex flex-col gap-4" variants={fadeUp}>
    <div className="flex flex-wrap items-baseline justify-between gap-2">
      <h4 className="text-xl">{project.name}</h4>
      <span className={`badge-label ${statusVariant[project.status] || statusVariant.public}`}>
        {project.status === 'product' ? 'Product' : 'Public'}
      </span>
    </div>

    <p className="text-base text-text-paragraph">{project.shortDescription}</p>
    {project.note && <p className="text-sm italic text-text-muted">{project.note}</p>}

    <div className="mt-auto flex flex-wrap gap-2">
      {(project.technologies || []).slice(0, 6).map((tech) => (
        <span key={tech} className="tag">{tech}</span>
      ))}
    </div>

    {project.repositoryUrl && (
      <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer" className="link-arrow">
        Repository →
      </a>
    )}
    {project.documentationUrl && (
      <a href={project.documentationUrl} target="_blank" rel="noopener noreferrer" className="link-arrow">
        Read more →
      </a>
    )}
  </Motion.article>
);

export default ProjectCard;
