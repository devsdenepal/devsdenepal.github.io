import React from 'react';
import { motion as Motion } from 'framer-motion';
import { RiMapPin2Line } from 'react-icons/ri';
import { StaggerGrid } from './Motion';
import { fadeUp } from '../lib/motion';

const EducationEntry = ({ item }) => (
  <Motion.article className="card" variants={fadeUp}>
    <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
      <h4>{item.qualification}</h4>
      {item.status === 'current' && <span className="text-sm text-primary">Current</span>}
    </div>
    <h5 className="mb-2 text-sm text-text-muted">{item.institution}</h5>

    <p className="mb-2 text-base text-text-paragraph">
      {item.academicStage && <span>{item.academicStage} · </span>}
      {item.program}
    </p>

    <p className="mb-2 text-base text-text-paragraph">
      {item.startDate && item.endDate ? (
        <span>{item.startDate} – {item.endDate}</span>
      ) : item.startDate ? (
        <span>{item.startDate} to present</span>
      ) : null}
    </p>

    {item.location && (
      <p className="mb-3 flex items-center gap-2 text-sm text-text-muted">
        <RiMapPin2Line size={14} /> {item.location}
      </p>
    )}
    {item.description && <p className="text-base text-text-paragraph">{item.description}</p>}
  </Motion.article>
);

const EducationTimeline = ({ data }) => (
  <section className="page-section" aria-labelledby="education-heading">
    <h2 id="education-heading" className="mb-8">Education</h2>
    <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {data.map((item) => (
        <EducationEntry key={item.qualification} item={item} />
      ))}
    </StaggerGrid>
  </section>
);

export default EducationTimeline;
