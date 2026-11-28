import React from 'react';
import publications from '../data/publications.json';
import PublicationCard from '../components/PublicationCard';
import ResearchEntry from '../components/ResearchEntry';
import { StaggerGrid } from '../components/Motion';
import { useDocumentMeta } from '../lib/useDocumentMeta';

const PublicationsPage = () => {
  useDocumentMeta('Writing - Dev Gautam Kumar');
  const featured = publications.publications.filter((publication) => publication.featured);
  const rest = publications.publications.filter((publication) => !publication.featured);

  const renderSection = (id, title, items) => {
    if (items.length === 0) return null;
    return (
      <section className="page-section" aria-labelledby={id}>
        <h2 id={id} className="mb-4">{title}</h2>
        <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {items.map((publication) => (
            <PublicationCard key={publication.slug} publication={publication} />
          ))}
        </StaggerGrid>
      </section>
    );
  };

  return (
    <>
      <header className="mb-8">
        <h1 className="mb-3">Publications &amp; Research</h1>
        <p className="text-base leading-relaxed text-text-paragraph">
          A structured archive of technical writing, OSINT research, cybersecurity articles,
          and educational material. The full writing archive is published on Medium.
        </p>
        <a
          href={publications.authorProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="link-arrow mt-4"
        >
          Read all articles on Medium
        </a>
      </header>

      {renderSection('featured-publications', 'Featured', featured)}
      {renderSection('articles', 'Articles', rest)}

      <section className="page-section" aria-labelledby="research-heading">
        <h2 id="research-heading" className="mb-4">Research Archive</h2>
        <p className="mb-8 text-base leading-relaxed text-text-paragraph">
          Research entries with methodology, findings, and limitations. Draft work is
          marked separately from published articles.
        </p>
        <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {publications.research.map((research) => (
            <ResearchEntry key={research.title} research={research} />
          ))}
        </StaggerGrid>
      </section>
    </>
  );
};

export default PublicationsPage;
