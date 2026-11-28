import React from 'react';

const typeConfig = {
  individual: { label: 'Individual', color: 'var(--color-primary)', bg: 'var(--color-primary-wash)' },
  team: { label: 'Team', color: 'var(--color-secondary)', bg: 'var(--color-secondary-wash)' },
};

const AchievementCard = ({ achievement }) => {
  const config = typeConfig[achievement.type] || typeConfig.individual;
  const verified = achievement.verificationStatus === 'independently_verified';
  const badgeColor = verified ? 'var(--color-primary)' : 'var(--color-text-muted)';
  const badgeBg = verified ? 'var(--color-primary-wash)' : 'var(--color-panel)';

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
        <span
          style={{
            fontSize: '0.7rem',
            padding: '0.15rem 0.5rem',
            border: '1px solid',
            borderColor: badgeColor,
            borderRadius: '9999px',
            color: badgeColor,
            background: badgeBg,
            textTransform: 'uppercase',
            letterSpacing: '0.05rem',
          }}
        >
          {achievement.verificationStatus.replace('_', ' ')}
        </span>
      </div>
      <h4 style={{ margin: 0, fontSize: '1.125rem', color: 'var(--color-ink)', lineHeight: 1.3 }}>
        {achievement.name}
      </h4>
      <p style={{ margin: '0 0 1rem 0', fontSize: '0.9rem', color: 'var(--color-text-paragraph)', lineHeight: 1.55 }}>
        {achievement.description}
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
        {achievement.issuer && (
          <span style={{ fontSize: '0.7rem', padding: '0.15rem 0.5rem', border: '1px solid var(--color-border)', borderRadius: '9999px', color: 'var(--color-text-paragraph)', background: 'var(--color-panel)' }}>
            {achievement.issuer}
          </span>
        )}
        {achievement.date && (
          <span style={{ fontSize: '0.7rem', padding: '0.15rem 0.5rem', border: '1px solid var(--color-border)', borderRadius: '9999px', color: 'var(--color-text-paragraph)', background: 'var(--color-panel)' }}>
            {new Date(achievement.date).toLocaleDateString('en-US', { year: 'numeric' })}
          </span>
        )}
        {achievement.category && (
          <span style={{ fontSize: '0.7rem', padding: '0.15rem 0.5rem', border: '1px solid var(--color-border)', borderRadius: '9999px', color: 'var(--color-text-paragraph)', background: 'var(--color-panel)' }}>
            {achievement.category}
          </span>
        )}
      </div>
      {achievement.credentialUrl && (
        <a
          href={achievement.credentialUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: 'var(--color-primary)',
            textDecoration: 'none',
            fontSize: '0.85rem',
            fontWeight: 500,
            marginBottom: '1rem',
          }}
        >
          Verify credential →
        </a>
      )}
      {achievement.note && (
        <p style={{ margin: '0.75rem 0 0 0', fontSize: '0.75rem', color: 'var(--color-text-muted)', fontStyle: 'italic' }}>
          {achievement.note}
        </p>
      )}
    </article>
  );
};

export default AchievementCard;
