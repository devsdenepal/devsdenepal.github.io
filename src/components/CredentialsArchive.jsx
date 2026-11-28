import React from 'react';

const CredentialCard = ({ credential }) => (
  <article className="card">
    <h4 className="mb-2">{credential.name}</h4>
    <h5 className="mb-2 text-sm text-text-muted">{credential.issuingOrganization}</h5>
    <p className="mb-3 text-base text-text-paragraph">
      {credential.category} · {credential.issueDate}
    </p>

    {credential.relatedSkills && credential.relatedSkills.length > 0 && (
      <div className="mb-3 flex flex-wrap gap-2">
        {credential.relatedSkills.map((skill, i) => (
          <span key={i} className="tag">{skill}</span>
        ))}
      </div>
    )}

    {credential.verificationUrl && (
      <a href={credential.verificationUrl} target="_blank" rel="noopener noreferrer" className="link-arrow">
        View credential →
      </a>
    )}
    {!credential.verificationUrl && (
      <p className="text-sm text-text-muted">Listed on issuer or platform profile.</p>
    )}
    {credential.note && <p className="mt-2 text-sm italic text-text-muted">{credential.note}</p>}
  </article>
);

const CredentialsArchive = ({ data }) => (
  <section className="page-section" aria-labelledby="credentials-heading">
    <h2 id="credentials-heading" className="mb-4">Credentials and Certifications</h2>
    <p className="mb-8 text-base text-text-paragraph">
      Recognitions and certifications across security, cloud, and professional development.
    </p>
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {data.map((credential) => (
        <CredentialCard key={credential.name} credential={credential} />
      ))}
    </div>
  </section>
);

export default CredentialsArchive;
