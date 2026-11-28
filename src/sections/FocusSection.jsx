import React from 'react';

export default function FocusSection() {
  return (
    <section
      id="focus"
      className="page-section relative z-10"
      style={{
        backgroundColor: 'var(--color-text)',
        color: 'var(--color-bg)',
      }}
    >
      <div className="max-w-4xl mx-auto px-6 text-center">
        <span className="section-label">Focus</span>
        <h2 className="mb-6">Two things I care about</h2>
        <div className="grid gap-8 md:grid-cols-2">
          <article className="p-8 rounded-xl border border-accent/20 bg-accent/5">
            <h3 className="mb-3 text-xl font-semibold">AI design tools</h3>
            <p className="text-text-muted leading-relaxed">
              Editable, not flattened. Generative design you can actually
              keep working with.
            </p>
          </article>
          <article className="p-8 rounded-xl border border-accent/20 bg-accent/5">
            <h3 className="mb-3 text-xl font-semibold">OSINT &amp; security</h3>
            <p className="text-text-muted leading-relaxed">
              Open-source intelligence frameworks, DNS privacy research, and
              authorized security tooling.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
