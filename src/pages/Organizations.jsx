import React from 'react';
import organizations from '../data/organizations.json';
import OrganizationCard from '../components/OrganizationCard';
import Layout from '../components/Layout';

const OrganizationsPage = () => (
  <Layout>
    <header className="mb-8">
      <h1 className="mb-3">Organizations &amp; Community</h1>
      <p className="text-base leading-relaxed text-text-paragraph">
        Professional organizations, community groups, and initiatives Dev Gautam Kumar
        is involved with. Employment relationships are distinguished from volunteer and
        community participation.
      </p>
    </header>

    <section className="page-section" aria-labelledby="organizations-list-heading">
      <h2 id="organizations-list-heading" className="mb-8">Organizations</h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {organizations.organizations.map((organization) => (
          <OrganizationCard key={organization.slug} org={organization} />
        ))}
      </div>
    </section>
  </Layout>
);

export default OrganizationsPage;
