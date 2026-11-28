import React from 'react';

export default function FocusSection() {
  return (
    <section
      id="focus"
      data-surface="light"
      className="page-section relative z-10"
      style={{
        backgroundColor: 'var(--color-text)',
        color: 'var(--color-bg)',
      }}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 max-w-2xl">
          <h2 className="mb-3 font-bold" style={{ color: 'var(--color-bg)' }}>
            Focus areas
          </h2>
          <p className="text-base leading-relaxed" style={{ color: 'oklch(0.30 0.01 280)' }}>
            Three domains where my public projects and technical writing sit.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <article
            className="rounded-xl border p-8 lg:col-span-7"
            style={{
              backgroundColor: 'oklch(0.99 0.005 280)',
              borderColor: 'oklch(0.84 0.01 280)',
              color: 'var(--color-bg)',
            }}
          >
            <h3 className="mb-3 text-xl font-semibold" style={{ color: 'var(--color-bg)' }}>
              AI design systems
            </h3>
            <p className="text-base leading-relaxed" style={{ color: 'oklch(0.28 0.01 280)' }}>
              Oovi is an editable graphic design system that turns prompts into structured layers, shapes, and text instead of flattened images.
            </p>
          </article>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <article
              className="rounded-xl border p-6"
              style={{
                backgroundColor: 'oklch(0.99 0.005 280)',
                borderColor: 'oklch(0.84 0.01 280)',
                color: 'var(--color-bg)',
              }}
            >
              <h3 className="mb-2 text-lg font-semibold" style={{ color: 'var(--color-bg)' }}>
                OSINT tooling
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'oklch(0.28 0.01 280)' }}>
                Project Arjuna centralizes discovery, collection, verification, and mapping in a local-first framework.
              </p>
            </article>

            <article
              className="rounded-xl border p-6"
              style={{
                backgroundColor: 'oklch(0.99 0.005 280)',
                borderColor: 'oklch(0.84 0.01 280)',
                color: 'var(--color-bg)',
              }}
            >
              <h3 className="mb-2 text-lg font-semibold" style={{ color: 'var(--color-bg)' }}>
                Security &amp; networking
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'oklch(0.28 0.01 280)' }}>
                GDNS provides asynchronous DNS and DNS-over-HTTPS with query analytics; andro-predom scripts Android security testing over ADB.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
