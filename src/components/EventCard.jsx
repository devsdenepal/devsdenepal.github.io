import React from 'react';
import { motion as Motion } from 'framer-motion';
import { RiMapPin2Line } from 'react-icons/ri';
import { fadeUp } from '../lib/motion';

const typeConfig = {
  event_organization: { label: 'Event Organization', style: 'border-primary bg-primary/10 text-primary' },
  event_participation: { label: 'Event Participation', style: 'border-border bg-panel text-text-muted' },
  hackathon: { label: 'Hackathon', style: 'border-secondary bg-secondary/10 text-secondary' },
  speaking_engagement: { label: 'Speaking Engagement', style: 'border-secondary bg-secondary/10 text-secondary' },
  mentorship: { label: 'Mentorship', style: 'border-tertiary bg-tertiary/10 text-tertiary' },
  workshop: { label: 'Workshop', style: 'border-tertiary bg-tertiary/10 text-tertiary' },
  community_administration: { label: 'Community Administration', style: 'border-border bg-panel text-text-muted' },
  volunteering: { label: 'Volunteering', style: 'border-border bg-panel text-text-muted' },
};

const EventCard = ({ event }) => {
  const config = typeConfig[event.type] || typeConfig.event_participation;
  const date = event.date
    ? new Date(event.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    : 'Undated';

  return (
    <Motion.article className="card flex flex-col gap-3" variants={fadeUp}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <span className={`badge-label ${config.style}`}>{config.label}</span>
        <time className="text-xs text-text-muted">{date}</time>
      </div>

      <h4 className="text-lg">{event.name}</h4>
      <p className="text-base text-text-paragraph">{event.description}</p>

      <div className="flex flex-col gap-1 text-sm text-text-paragraph">
        {event.location && (
          <p className="flex items-center gap-2">
            <RiMapPin2Line size={14} /> {event.location}
          </p>
        )}
        {event.organizer && <p>Organizer: {event.organizer}</p>}
        <p>Role: {event.participationRole}</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {(event.topics || []).map((topic) => (
          <span key={topic} className="tag">{topic}</span>
        ))}
      </div>

      {(event.relatedOrganizations || []).length > 0 && (
        <p className="text-xs text-text-muted">
          Organizations: {event.relatedOrganizations.join(', ')}
        </p>
      )}
    </Motion.article>
  );
};

export default EventCard;
