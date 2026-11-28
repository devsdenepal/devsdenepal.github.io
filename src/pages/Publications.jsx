import React from 'react';
import publications from '../data/publications.json';
import { StaggerGrid } from '../components/Motion';
import { useDocumentMeta } from '../lib/useDocumentMeta';

// Articles to keep reachable via Medium only (not featured on this page).
const HIDDEN_ARTICLE_TITLES = new Set([
  'Hunt Down Your Colleagues with OSINT',
  'Disappear from Social Life Using This Bash Script',
  'Brute Forcing Web Logins Anonymously: Xupa-Rustam',
]);

const PublicationsPage = () => {
  useDocumentMeta('Writing - Dev Gautam Kumar');

  const featured = publications.publications.filter((publication) => publication.featured);
  const otherArticles = publications.publications.filter(
    (publication) => !publication.featured && publication.contentType === 'article' && !HIDDEN_ARTICLE_TITLES.has(publication.title)
  );
  const newsletter = publications.publications.find(
    (publication) => publication.contentType === 'newsletter'
  );

  return (
    <>
      <header className="mb-8">
        <h1 className="mb-3">Writing</h1>
        <p className="text-base leading-relaxed text-text-paragraph">
          My published research and articles. The full writing archive is on Medium.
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

      {/* Featured: the two research pieces, folded into one section with labelled links. */}
      {featured.length > 0 && (
        <section className="page-section mb-12" aria-labelledby="featured-heading">
          <h2 id="featured-heading" className="mb-4">Featured Research</h2>
          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {featured.map((publication) => (
              <article key={publication.slug} className="card p-6">
                <h3 className="mb-2 text-lg font-semibold">{publication.title}</h3>
                <p className="mb-3 text-base text-text-paragraph">
                  {publication.summary}
                </p>
                <p className="mb-3 text-sm text-text-muted">
                  {publication.publicationDate} &nbsp;|&nbsp; {publication.platform}
                </p>
                <a
                  href={publication.originalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-arrow"
                >
                  Read on {publication.platform}
                </a>
              </article>
            ))}
          </StaggerGrid>
        </section>
      )}

      {/* Compact list of 3-5 most relevant articles. */}
      {otherArticles.length > 0 && (
        <section className="page-section mb-12" aria-labelledby="articles-heading">
          <h2 id="articles-heading" className="mb-4">Articles</h2>
          <ul className="space-y-3">
            {otherArticles.slice(0, 5).map((publication) => (
              <li key={publication.slug} className="flex items-baseline justify-between gap-2 p-3 rounded-lg border border-border bg-panel">
                <div>
                  <a
                    href={publication.originalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-heading hover:text-primary"
                  >
                    {publication.title}
                  </a>
                  <p className="text-xs text-text-muted">
                    {publication.publicationDate} &nbsp;|&nbsp; {publication.topic}
                  </p>
                </div>
                <span className="text-xs text-primary">Read →</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Newsletter as a single link. */}
      {newsletter && (
        <section className="page-section mb-12" aria-labelledby="newsletter-heading">
          <h2 id="newsletter-heading" className="mb-4">Newsletter</h2>
          <p className="text-base text-text-paragraph">
            {newsletter.summary}
          </p>
          <a
            href={newsletter.originalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-arrow"
          >
            Subscribe on LinkedIn
          </a>
        </section>
      )}
    </>
  );
};

export default PublicationsPage;
