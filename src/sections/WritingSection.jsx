import React from 'react';
import publications from '../data/publications.json';
import { useDocumentMeta } from '../lib/useDocumentMeta';

const HIDDEN_ARTICLE_TITLES = new Set([
  'Disappear from Social Life Using This Bash Script',
  'Brute Forcing Web Logins Anonymously: Xupa-Rustam',
]);

export default function WritingSection() {
  useDocumentMeta('Writing - Dev Gautam Kumar');
  const featured = publications.publications.filter((p) => p.featured);
  const otherArticles = publications.publications.filter(
    (p) =>
      !p.featured &&
      p.contentType === 'article' &&
      !HIDDEN_ARTICLE_TITLES.has(p.title)
  );

  return (
    <section id="writing" className="page-section relative z-10" style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-8">
          <span className="section-label">Writing</span>
          <h2 className="mb-4">Research and articles</h2>
          <p className="text-base text-text-muted">
            My published research and articles. The full archive is on Medium.
          </p>
        </div>

        {/* Featured research */}
        {featured.length > 0 && (
          <section className="mb-12">
            <h3 className="mb-6 text-lg font-semibold">Featured research</h3>
            <div className="grid gap-6 lg:grid-cols-2">
              {featured.map((publication) => (
                <article
                  key={publication.slug}
                  className="p-6 rounded-lg border border-border bg-surface"
                >
                  <h4 className="mb-2 text-lg font-semibold">
                    {publication.title}
                  </h4>
                  <p className="mb-4 text-sm text-text-muted line-clamp-3">
                    {publication.summary}
                  </p>
                  <p className="mb-3 text-xs text-text-muted">
                    {publication.publicationDate} | {publication.platform}
                  </p>
                  <a
                    href={publication.originalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-arrow text-xs"
                  >
                    Read on {publication.platform}
                  </a>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Compact article list */}
        {otherArticles.length > 0 && (
          <section>
            <h3 className="mb-6 text-lg font-semibold">Articles</h3>
            <ul className="space-y-3">
              {otherArticles.slice(0, 5).map((publication) => (
                <li key={publication.slug} className="p-3 rounded-lg border border-border bg-surface">
                  <div className="flex items-baseline justify-between gap-2">
                    <div>
                      <a
                        href={publication.originalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-text-heading hover:text-accent transition-colors"
                      >
                        {publication.title}
                      </a>
                      <p className="text-xs text-text-muted">
                        {publication.publicationDate} | {publication.topic}
                      </p>
                    </div>
                    <span className="text-xs text-accent">Read →</span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </section>
  );
}
