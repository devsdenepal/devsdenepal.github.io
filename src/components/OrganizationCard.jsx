import React from 'react';
import { motion as Motion } from 'framer-motion';
import { RiMapPin2Line } from 'react-icons/ri';
import { fadeUp } from '../lib/motion';

const OrganizationCard = ({ org }) => (
  <Motion.article className="card flex h-full flex-col gap-4" variants={fadeUp}>
    <h4 className="text-lg">{org.name}</h4>
    <p className="text-base text-text-paragraph">{org.description}</p>

    {org.organizationType && <p className="text-sm text-text-muted">{org.organizationType}</p>}
    {org.location && (
      <p className="flex items-center gap-2 text-sm text-text-paragraph">
        <RiMapPin2Line size={14} /> {org.location}
      </p>
    )}

    {org.relatedRoles && org.relatedRoles.length > 0 && (
      <div className="flex flex-wrap gap-2">
        {org.relatedRoles.map((role, i) => (
          <span key={i} className="tag">{role}</span>
        ))}
      </div>
    )}

    {org.website && (
      <a href={org.website} target="_blank" rel="noopener noreferrer" className="link-arrow">
        Website →
      </a>
    )}
    {org.socialLinks?.github && (
      <a href={org.socialLinks.github} target="_blank" rel="noopener noreferrer" className="link-arrow">
        GitHub →
      </a>
    )}
    {org.relationship && <p className="mt-auto text-sm text-text-muted">{org.relationship}</p>}
  </Motion.article>
);

export default OrganizationCard;
