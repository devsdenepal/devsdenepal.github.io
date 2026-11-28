import React from 'react';
import { Container } from 'react-bootstrap';
import publications from '../data/publications.json';
import PublicationCard from '../components/PublicationCard';
import ResearchEntry from '../components/ResearchEntry';
import Layout from '../components/Layout';

const PublicationsPage = () => {
  const featured = publications.publications.filter((p) => p.featured);
  const rest = publications.publications.filter((p) => !p.featured);

  const renderSection = (title, items) => {
    if (items.length === 0) return null;
    return (
      <section className="page-section" aria-labelledby={title.toLowerCase().replace(/\s+/g, '-')}>
        <h2 id={title.toLowerCase().replace(/\s+/g, '-')}>{title}</h2>
        <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
          {items.map((pub) => (
            <PublicationCard key={pub.slug} publication={pub} />
          ))}
        </div>
      </section>
    );
  };

  return (
    <Layout>
      <Container>
        <h1 style={{ marginBottom: '0.5rem' }}>Publications &amp; Research</h1>
        <p style={{ marginBottom: '2rem', color: '#c4c8d0', fontSize: '1rem', lineHeight: 1.55 }}>
          A structured archive of technical writing, OSINT research, cybersecurity articles, and educational material.
          Original source links and dates are preserved where verified.
        </p>

        {renderSection('Featured', featured)}
        {renderSection('Articles', rest)}

        <section className="page-section" aria-labelledby="research-heading">
          <h2 id="research-heading">Research Archive</h2>
          <p style={{ marginBottom: '1.5rem', color: '#c4c8d0', fontSize: '1rem', lineHeight: 1.55 }}>
            Dedicated research entries with methodology, findings, and limitations. Unpublished or in-progress research
            is clearly distinguished from published work.
          </p>
          <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
            {publications.research.map((research) => (
              <ResearchEntry key={research.title} research={research} />
            ))}
          </div>
        </section>
      </Container>
    </Layout>
  );
};

export default PublicationsPage;
