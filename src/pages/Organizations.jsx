import React from 'react';
import { Container } from 'react-bootstrap';
import organizations from '../data/organizations.json';
import OrganizationCard from '../components/OrganizationCard';
import Layout from '../components/Layout';

const OrganizationsPage = () => {
  return (
    <Layout>
      <Container>
        <h1 style={{ marginBottom: '1rem' }}>Organizations &amp; Community</h1>
        <p style={{ marginBottom: '2rem', color: 'var(--color-text-paragraph)', fontSize: 'var(--text-base)', lineHeight: 1.55 }}>
          Professional organizations, community groups, and initiatives Dev Gautam Kumar is involved with.
          Employment relationships are distinguished from volunteer and community participation.
        </p>

        <section className="page-section" aria-labelledby="organizations-list-heading">
          <h2 id="organizations-list-heading">Organizations</h2>
          <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
            {organizations.organizations.map((org) => (
              <OrganizationCard key={org.slug} org={org} />
            ))}
          </div>
        </section>
      </Container>
    </Layout>
  );
};

export default OrganizationsPage;
