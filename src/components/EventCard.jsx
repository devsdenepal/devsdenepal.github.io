import React from 'react';

const typeConfig = {
  event_organization: { label: 'Event Organization', color: '#13B0F5', bg: '#0b1a26' },
  event_participation: { label: 'Event Participation', color: '#7a7f8a', bg: '#131418' },
  speaking_engagement: { label: 'Speaking Engagement', color: '#E70FAA', bg: '#1b0a1a' },
  mentorship: { label: 'Mentorship', color: '#4C6FB4', bg: '#0c1a2a' },
  workshop: { label: 'Workshop', color: '#4C6FB4', bg: '#0c1a2a' },
  community_administration: { label: 'Community Administration', color: '#7a7f8a', bg: '#131418' },
  volunteering: { label: 'Volunteering', color: '#7a7f8a', bg: '#131418' },
};

const EventCard = ({ event }) => {
  const config = typeConfig[event.type] || typeConfig.event_participation;
  const date = event.date
    ? new Date(event.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : 'Date not verified';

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
        <time style={{ fontSize: '0.75rem', color: '#7a7f8a' }}>{date}</time>
      </div>
      <h4 style={{ margin: 0, fontSize: '1.125rem', color: '#f4f5f7', lineHeight: 1.3 }}>
        {event.name}
      </h4>
      <p style={{ margin: '0 0 1rem 0', fontSize: '0.9rem', color: '#c4c8d0', lineHeight: 1.55 }}>
        {event.description}
      </p>
      <div style={{ marginBottom: '1rem' }}>
        {event.location && (
          <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.85rem', color: '#c4c8d0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            📍 {event.location}
          </p>
        )}
        {event.organizer && (
          <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.85rem', color: '#c4c8d0' }}>
            Organizer: {event.organizer}
          </p>
        )}
        <p style={{ margin: 0, fontSize: '0.85rem', color: '#c4c8d0' }}>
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
              border: '1px solid #282a30',
              borderRadius: '9999px',
              color: '#c4c8d0',
              background: '#131418',
            }}
          >
            {topic}
          </span>
        ))}
      </div>
      {(event.relatedOrganizations || []).length > 0 && (
        <p style={{ margin: '0 0 1rem 0', fontSize: '0.8rem', color: '#7a7f8a' }}>
          Organizations: {event.relatedOrganizations.join(', ')}
        </p>
      )}
    </article>
  );
};

export default EventCard;
