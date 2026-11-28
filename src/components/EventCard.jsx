import React from 'react';
import { RiMapPin2Line } from 'react-icons/ri';

const typeConfig = {
  event_organization: { label: 'Event Organization', color: 'var(--color-primary)', bg: 'var(--color-primary-wash)' },
  event_participation: { label: 'Event Participation', color: 'var(--color-text-muted)', bg: 'var(--color-panel)' },
  speaking_engagement: { label: 'Speaking Engagement', color: 'var(--color-secondary)', bg: 'var(--color-secondary-wash)' },
  mentorship: { label: 'Mentorship', color: 'var(--color-tint-text)', bg: 'var(--color-tint-wash)' },
  workshop: { label: 'Workshop', color: 'var(--color-tint-text)', bg: 'var(--color-tint-wash)' },
  community_administration: { label: 'Community Administration', color: 'var(--color-text-muted)', bg: 'var(--color-panel)' },
  volunteering: { label: 'Volunteering', color: 'var(--color-text-muted)', bg: 'var(--color-panel)' },
};

const EventCard = ({ event }) => {
  const config = typeConfig[event.type] || typeConfig.event_participation;
  const date = event.date
    ? new Date(event.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : 'Undated';

  return (
    <article className="jobContainer" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.5rem', flexWrap: 'wrap' }}>
        <span
          style={{
            fontSize: 'var(--text-xs)',
            padding: '0.15rem 0.5rem',
            border: '1px solid',
            borderColor: config.color,
            borderRadius: 'var(--radius-full)',
            color: config.color,
            background: config.bg,
          }}
        >
          {config.label}
        </span>
        <time style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{date}</time>
      </div>
      <h4 style={{ margin: 0, fontSize: 'var(--text-lg)', color: 'var(--color-ink)', lineHeight: 1.3 }}>
        {event.name}
      </h4>
      <p style={{ margin: '0 0 1rem 0', fontSize: 'var(--text-base)', color: 'var(--color-text-paragraph)', lineHeight: 1.55 }}>
        {event.description}
      </p>
      <div style={{ marginBottom: '1rem' }}>
        {event.location && (
          <p style={{ margin: '0 0 0.5rem 0', fontSize: 'var(--text-sm)', color: 'var(--color-text-paragraph)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <RiMapPin2Line size={14} /> {event.location}
          </p>
        )}
        {event.organizer && (
          <p style={{ margin: '0 0 0.5rem 0', fontSize: 'var(--text-sm)', color: 'var(--color-text-paragraph)' }}>
            Organizer: {event.organizer}
          </p>
        )}
        <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--color-text-paragraph)' }}>
          Role: {event.participationRole}
        </p>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
        {(event.topics || []).map((topic) => (
          <span
            key={topic}
            style={{
              fontSize: 'var(--text-xs)',
              padding: '0.15rem 0.5rem',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-full)',
              color: 'var(--color-text-paragraph)',
              background: 'var(--color-panel)',
            }}
          >
            {topic}
          </span>
        ))}
      </div>
      {(event.relatedOrganizations || []).length > 0 && (
        <p style={{ margin: '0 0 1rem 0', fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>
          Organizations: {event.relatedOrganizations.join(', ')}
        </p>
      )}
    </article>
  );
};

export default EventCard;
