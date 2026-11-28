import React from 'react';
import { motion as Motion } from 'framer-motion';
import { fadeUp } from '../lib/motion';

const typeConfig = {
  individual: { label: 'Individual', style: 'border-primary bg-primary/10 text-primary' },
  team: { label: 'Team', style: 'border-secondary bg-secondary/10 text-secondary' },
};

const AchievementCard = ({ achievement }) => {
  const config = typeConfig[achievement.type] || typeConfig.individual;

  return (
    <Motion.article className="card flex flex-col gap-3" variants={fadeUp}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <span className={`badge-label ${config.style}`}>{config.label}</span>
      </div>

      <h4 className="text-lg">{achievement.name}</h4>
      <p className="text-base text-text-paragraph">{achievement.description}</p>

      <div className="flex flex-wrap gap-2">
        {achievement.issuer && <span className="tag">{achievement.issuer}</span>}
        {achievement.date && (
          <span className="tag">
            {new Date(achievement.date).toLocaleDateString('en-US', { year: 'numeric' })}
          </span>
        )}
        {achievement.category && <span className="tag">{achievement.category}</span>}
      </div>

      {achievement.credentialUrl && (
        <a href={achievement.credentialUrl} target="_blank" rel="noopener noreferrer" className="link-arrow">
          Verify credential →
        </a>
      )}
      {achievement.note && <p className="text-xs italic text-text-muted">{achievement.note}</p>}
    </Motion.article>
  );
};

export default AchievementCard;
