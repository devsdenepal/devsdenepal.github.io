import React from 'react';

const CredentialCard = ({ credential }) => {
  const isVerified = credential.verificationStatus === 'independently_verified';
  const badgeColor = isVerified ? '#0b1a26' : '#131418';
  const badgeTextColor = isVerified ? '#13B0F5' : '#7a7f8a';

  return (
    <article className="jobContainer">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
        <h4 style={{ margin: 0 }}>{credential.name}</h4>
        <span
          style={{
            fontSize: '0.75rem',
            padding: '0.2rem 0.5rem',
            border: '1px solid #282a30',
            borderRadius: '9999px',
            color: badgeTextColor,
            background: badgeColor,
          }}
        >
          {credential.verificationStatus.replace('_', ' ')}
        </span>
      </div>
      <h5 style={{ margin: '0 0 0.25rem 0' }}>{credential.issuingOrganization}</h5>
      <p className="text-muted" style={{ margin: '0 0 0.75rem 0', fontSize: '0.9rem' }}>
        {credential.category} · {credential.issueDate}
      </p>
      {credential.relatedSkills && credential.relatedSkills.length > 0 && (
        <div style={{ marginBottom: '0.75rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {credential.relatedSkills.map((skill, i) => (
            <span
              key={i}
              style={{
                fontSize: '0.75rem',
                padding: '0.2rem 0.5rem',
                border: '1px solid #282a30',
                borderRadius: '9999px',
                color: '#7a7f8a',
                background: '#131418',
              }}
            >
              {skill}
            </span>
          ))}
        </div>
      )}
      {credential.verificationUrl && (
        <a
          href={credential.verificationUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            color: '#13B0F5',
            textDecoration: 'none',
            fontSize: '0.9rem',
            fontWeight: 500,
          }}
        >
          Verify credential →
        </a>
      )}
      {!credential.verificationUrl && (
        <p style={{ margin: 0, fontSize: '0.85rem', color: '#7a7f8a' }}>
          No public verification URL available — listed on issuer/platform profile only.
        </p>
      )}
    </article>
  );
};

const CredentialsArchive = ({ data }) => (
  <section className="page-section" aria-labelledby="credentials-heading">
    <h2 id="credentials-heading">Credentials &amp; Certifications</h2>
    <p style={{ marginBottom: '2rem', color: '#c4c8d0', fontSize: '1rem' }}>
      Recognitions and certifications. Items marked
      <strong style={{ color: '#13B0F5' }}>independently verified</strong> have a
      publicly accessible verification record; all others are self-reported.
    </p>
    <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
      {data.map((credential) => (
        <CredentialCard key={credential.name} credential={credential} />
      ))}
    </div>
  </section>
);

export default CredentialsArchive;
