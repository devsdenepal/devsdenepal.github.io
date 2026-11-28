import React from 'react';

const CredentialCard = ({ credential }) => {
  return (
    <article className="jobContainer">
      <h4 style={{ margin: '0 0 0.5rem 0' }}>{credential.name}</h4>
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
                border: '1px solid var(--color-border)',
                borderRadius: '9999px',
                color: 'var(--color-text-muted)',
                background: 'var(--color-panel)',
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
            color: 'var(--color-primary)',
            textDecoration: 'none',
            fontSize: '0.9rem',
            fontWeight: 500,
          }}
        >
          Verify credential →
        </a>
      )}
      {!credential.verificationUrl && (
        <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
          Listed on issuer/platform profile.
        </p>
      )}
    </article>
  );
};

const CredentialsArchive = ({ data }) => (
  <section className="page-section" aria-labelledby="credentials-heading">
    <h2 id="credentials-heading">Credentials &amp; Certifications</h2>
    <p style={{ marginBottom: '2rem', color: 'var(--color-text-paragraph)', fontSize: '1rem' }}>
      Recognitions and certifications across security, cloud, and professional development.
    </p>
    <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
      {data.map((credential) => (
        <CredentialCard key={credential.name} credential={credential} />
      ))}
    </div>
  </section>
);

export default CredentialsArchive;
