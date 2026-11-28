import React from 'react';
import { Container } from 'react-bootstrap';
import organizations from '../data/organizations.json';
import OrganizationCard from '../components/OrganizationCard';
import Layout from '../components/Layout';

const OrganizationsPage = () => {
  const verified = organizations.organizations.filter(
    (o) => o.verificationStatus === 'independently_verified'
  );
  const publicDoc = organizations.organizations.filter(
    (o) => o.verificationStatus === 'publicly_documented'
  );
  const selfReported = organizations.organizations.filter(
    (o) => o.verificationStatus === 'self_reported'
  );

  const renderSection = (title, items, intro) => {
    if (items.length === 0) return null;
    return (
      <section className="page-section" aria-labelledby={title.toLowerCase().replace(/\s+/g, '-')}>
        <h2 id={title.toLowerCase().replace(/\s+/g, '-')}>{title}</h2>
        {intro && <p style={{ marginBottom: '2rem', color: '#c4c8d0', fontSize: '1rem' }}>{intro}</p>}
        <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
          {items.map((org) => (
            <OrganizationCard key={org.slug} org={org} />
          ))}
        </div>
      </section>
    );
  };

  return (
    <Layout>
      <Container>
        <h1 style={{ marginBottom: '1rem' }}>Organizations &amp; Community</h1>
        <p style={{ marginBottom: '2rem', color: '#c4c8d0', fontSize: '1rem', lineHeight: 1.55 }}>
          Professional organizations, community groups, and initiatives Dev Gautam Kumar is involved with.
          Employment relationships are distinguished from volunteer and community participation.
        </p>

        {renderSection('Independently Verified', verified, 'Organizations with independently verifiable relationships or credentials.')}
        {renderSection('Publicly Documented', publicDoc, 'Organizations documented on public platforms such as GitHub.')}
        {renderSection('Self-Reported', selfReported, 'Organizations based on self-reported information. Relationships are not independently verified.')}
      </Container>
    </Layout>
  );
};

export default OrganizationsPage;
