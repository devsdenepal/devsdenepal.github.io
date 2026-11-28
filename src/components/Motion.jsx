import React from 'react';
import { motion as Motion } from 'framer-motion';
import { fadeUp, staggerContainer, viewport } from '../lib/motion';

export const Reveal = ({ children, className = '' }) => (
  <Motion.div
    className={className}
    variants={fadeUp}
    initial="visible"
    whileInView="visible"
    viewport={viewport}
  >
    {children}
  </Motion.div>
);

export const StaggerGrid = ({ children, className = '' }) => (
  <Motion.div
    className={className}
    variants={staggerContainer}
    initial="visible"
    whileInView="visible"
    viewport={viewport}
  >
    {children}
  </Motion.div>
);
