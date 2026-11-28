import React from 'react';
import { NavLink } from 'react-router-dom';
import publications from '../data/publications.json';
import { useDocumentMeta } from '../lib/useDocumentMeta';

const HIDDEN_ARTICLE_TITLES = new Set([
  'Disappear from Social Life Using This Bash Script',
  'Brute Forcing Web Logins Anonymously: Xupa-Rustam',
]);

export default function WritingSection({ isPage = false }) {
  const featured = publications.publications.filter((p) => p.featured);
  const otherArticles = publications.publications.filter(
    (p) =>
      !p.featured &&
      p.contentType === 'article' &&
      !HIDDEN_ARTICLE_TITLES.has(p.title)
  );
  const allVisible = [...featured, ...otherArticles];

  useDocumentMeta(
    isPage ? 'Writing - Dev Gautam Kumar' : null,
    isPage
      ? 'Published technical writing and research on OSINT, cybersecurity, DNS privacy, and software engineering.'
      : null,
    isPage
      ? {
          canonicalPath: '/writing',
          ogType: 'website',
          robots: 'index, follow',
          schema: {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Research and articles - Dev Gautam Kumar',
            url: 'https://devsdenepal.xyz/writing',
            author: { '@id': 'https://devsdenepal.xyz/#person' },
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: allVisible.map((pub, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                item: {
                  '@type': 'Article',
                  headline: pub.title,
                  url: pub.originalUrl,
                  ...(pub.publicationDate ? { datePublished: pub.publicationDate } : {}),
                  author: { '@id': 'https://devsdenepal.xyz/#person' },
                },
              })),
            },
          },
        }
      : null
  );
  const visibleArticles = isPage ? otherArticles : otherArticles.slice(0, 5);
  const HeadingTag = isPage ? 'h1' : 'h2';
  const SubHeadingTag = isPage ? 'h2' : 'h3';
  const CardHeadingTag = isPage ? 'h3' : 'h4';

  return (
    <section
      id="writing"
      className="page-section relative z-10"
      style={{ backgroundColor: 'var(--color-bg)' }}
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-8">
          <HeadingTag className="mb-3">Research and articles</HeadingTag>
          <p className="text-base text-text-muted">
            Published research and technical articles. Full archive on{' '}
            <a
              href={publications.authorProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:text-primary-tint underline underline-offset-4"
            >
              Medium
            </a>
            .
          </p>
        </div>

        {featured.length > 0 && (
          <section className="mb-12">
            <SubHeadingTag className="mb-6 text-lg font-semibold">Featured research</SubHeadingTag>
            <div className="grid gap-6 lg:grid-cols-2">
              {featured.map((publication) => (
                <article
                  key={publication.slug}
                  className="rounded-xl border border-border bg-surface p-6"
                >
                  <CardHeadingTag className="mb-2 text-lg font-semibold">
                    {publication.title}
                  </CardHeadingTag>
                  <p className="mb-4 line-clamp-3 text-sm text-text-muted">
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

        {visibleArticles.length > 0 && (
          <section>
            <SubHeadingTag className="mb-6 text-lg font-semibold">Articles</SubHeadingTag>
            <ul className="space-y-3">
              {visibleArticles.map((publication) => (
                <li
                  key={publication.slug}
                  className="rounded-xl border border-border bg-surface p-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <a
                        href={publication.originalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-text-heading transition-colors hover:text-accent"
                      >
                        {publication.title}
                      </a>
                      <p className="mt-1 text-xs text-text-muted">
                        {publication.publicationDate} | {publication.topic}
                      </p>
                    </div>
                    <a
                      href={publication.originalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-accent hover:text-primary-tint"
                    >
                      Read <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </li>
              ))}
            </ul>
            {!isPage && otherArticles.length > 5 && (
              <div className="mt-6">
                <NavLink to="/writing" className="link-arrow">
                  View all articles
                </NavLink>
              </div>
            )}
          </section>
        )}
      </div>
    </section>
  );
}
