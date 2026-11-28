import React from 'react';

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
    : '—';

  return (
    <article className="jobContainer" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.5rem', flexWrap: 'wrap' }}>
        <span
          style={{
            fontSize: '0.7rem',
            padding: '0.15rem 0.5rem',
            border: '1px solid',
            borderColor: config.color,
            borderRadius: '9999px',
            color: config.color,
            background: config.bg,
            textTransform: 'uppercase',
            letterSpacing: '0.05rem',
          }}
        >
          {config.label}
        </span>
        <time style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{date}</time>
      </div>
      <h4 style={{ margin: 0, fontSize: '1.125rem', color: 'var(--color-ink)', lineHeight: 1.3 }}>
        {event.name}
      </h4>
      <p style={{ margin: '0 0 1rem 0', fontSize: '0.9rem', color: 'var(--color-text-paragraph)', lineHeight: 1.55 }}>
        {event.description}
      </p>
      <div style={{ marginBottom: '1rem' }}>
        {event.location && (
          <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.85rem', color: 'var(--color-text-paragraph)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            📍 {event.location}
          </p>
        )}
        {event.organizer && (
          <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.85rem', color: 'var(--color-text-paragraph)' }}>
            Organizer: {event.organizer}
          </p>
        )}
        <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--color-text-paragraph)' }}>
          Role: {event.participationRole}
        </p>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
        {(event.topics || []).map((topic) => (
          <span
            key={topic}
            style={{
              fontSize: '0.7rem',
              padding: '0.15rem 0.5rem',
              border: '1px solid var(--color-border)',
              borderRadius: '9999px',
              color: 'var(--color-text-paragraph)',
              background: 'var(--color-panel)',
            }}
          >
            {topic}
          </span>
        ))}
      </div>
      {(event.relatedOrganizations || []).length > 0 && (
        <p style={{ margin: '0 0 1rem 0', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
          Organizations: {event.relatedOrganizations.join(', ')}
        </p>
      )}
    </article>
  );
};

export default EventCard;
