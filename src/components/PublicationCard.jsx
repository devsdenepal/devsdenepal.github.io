import React from 'react';
import { motion as Motion } from 'framer-motion';
import { fadeUp } from '../lib/motion';

const PublicationCard = ({ publication }) => {
  const date = publication.publicationDate
    ? new Date(publication.publicationDate).toLocaleDateString('en-US', {
        year: 'numeric', month: 'long', day: 'numeric',
      })
    : 'Undated';

  return (
    <Motion.article className="card flex flex-col gap-3" variants={fadeUp}>
      <time className="text-xs text-text-muted">{date}</time>
      <h4 className="text-lg">{publication.title}</h4>
      <p className="text-base text-text-paragraph">{publication.summary}</p>

      <div className="flex flex-wrap gap-2">
        {(publication.relatedTechnologies || []).slice(0, 5).map((tech) => (
          <span key={tech} className="tag">{tech}</span>
        ))}
      </div>

      <div className="mt-auto">
        <a href={publication.originalUrl} target="_blank" rel="noopener noreferrer" className="link-arrow">
          Read on {publication.platform} →
        </a>
      </div>
      {publication.note && <p className="text-xs italic text-text-muted">{publication.note}</p>}
    </Motion.article>
  );
};

export default PublicationCard;
