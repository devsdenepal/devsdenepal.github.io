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
      <div className="max-w-6xl mx-auto px-6 text-center">
        <span className="section-label">What I work on</span>
        <h2 className="mb-6">Focus areas</h2>
        <div className="grid gap-8 md:grid-cols-3">
          <article className="p-8 rounded-xl border border-border bg-surface-2">
            <h3 className="mb-3 text-xl font-semibold">AI design tools</h3>
            <p className="leading-relaxed">
              Oovi - an editable graphic design system that turns ideas into
              fully editable designs, not flattened images.
            </p>
          </article>
          <article className="p-8 rounded-xl border border-border bg-surface-2">
            <h3 className="mb-3 text-xl font-semibold">OSINT tooling</h3>
            <p className="leading-relaxed">
              Project Arjuna - a modular OSINT research framework for
              discovery, collection, verification, and contextual analysis.
            </p>
          </article>
          <article className="p-8 rounded-xl border border-border bg-surface-2">
            <h3 className="mb-3 text-xl font-semibold">Security &amp; networking</h3>
            <p className="leading-relaxed">
              GDNS - asynchronous DNS resolver with DNS-over-HTTPS; andro-predom
              - shell-based Android security toolkit on ADB.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
