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
        <p style={{ marginBottom: '1rem', color: 'var(--color-text-paragraph)', fontSize: 'var(--text-base)', lineHeight: 1.55 }}>
          A structured archive of technical writing, OSINT research, cybersecurity articles, and educational material.
          The full writing archive is published on Medium.
        </p>
        <p style={{ marginBottom: '2rem', fontSize: 'var(--text-base)' }}>
          <a
            href={publications.authorProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--color-primary)', textDecoration: 'none', fontWeight: 500 }}
          >
            Read all articles on Medium →
          </a>
        </p>

        {renderSection('Featured', featured)}
        {renderSection('Articles', rest)}

        <section className="page-section" aria-labelledby="research-heading">
          <h2 id="research-heading">Research Archive</h2>
          <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-paragraph)', fontSize: 'var(--text-base)', lineHeight: 1.55 }}>
            Research entries with methodology, findings, and limitations. Draft work is marked separately
            from published articles.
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
