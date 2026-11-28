import React from 'react';
import { motion as Motion } from 'framer-motion';
import { fadeUp } from '../lib/motion';

const Section = ({ label, children }) => (
  <div className="mb-4">
    <h5 className="mb-2 font-mono text-sm text-text-muted">{label}</h5>
    <p className="text-base text-text-paragraph">{children}</p>
  </div>
);

const ResearchEntry = ({ research }) => (
  <Motion.article className="card flex flex-col gap-3" variants={fadeUp}>
    <div className="flex flex-wrap items-baseline justify-between gap-2">
      <span className="badge-label border-secondary bg-secondary/10 text-secondary">
        {research.publicationStatus}
      </span>
    </div>

    <h4 className="text-lg">{research.title}</h4>

    <Section label="Research question">{research.researchQuestion}</Section>
    <Section label="Summary">{research.summary}</Section>
    {research.methodology && <Section label="Methodology">{research.methodology}</Section>}
    {research.findings && <Section label="Findings">{research.findings}</Section>}
    {research.limitations && <Section label="Limitations">{research.limitations}</Section>}

    {research.references && research.references.length > 0 && (
      <div className="mb-4">
        <h5 className="mb-2 font-mono text-sm text-text-muted">References</h5>
        <ul className="list-inside list-disc space-y-1">
          {research.references.map((ref, i) => (
            <li key={i}>
              <a href={ref} target="_blank" rel="noopener noreferrer" className="text-sm text-primary transition-colors duration-tactile ease-enter hover:text-primary-hover">
                {ref}
              </a>
            </li>
          ))}
        </ul>
      </div>
    )}
  </Motion.article>
);

export default ResearchEntry;
