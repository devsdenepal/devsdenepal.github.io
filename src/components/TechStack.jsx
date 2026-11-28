import React from 'react';
import { motion as Motion } from 'framer-motion';
import data from '/data/data.json';
import { StaggerGrid } from './Motion';
import { fadeUp } from '../lib/motion';

const TechStack = () => (
  <StaggerGrid className="grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
    {data.techStack.map((tech) => (
      <Motion.div
        key={tech.name}
        className="flex flex-col items-center gap-2 rounded-lg border border-border bg-panel p-4 text-center transition-colors duration-state ease-enter hover:border-primary-tint"
        variants={fadeUp}
      >
        <img
          src={tech.image}
          alt={tech.name}
          className="h-14 w-14 object-contain"
          loading="lazy"
          width={56}
          height={56}
        />
        <span className="font-mono text-xs text-text-paragraph capitalize">
          {tech.name}
        </span>
      </Motion.div>
    ))}
  </StaggerGrid>
);

export default TechStack;
