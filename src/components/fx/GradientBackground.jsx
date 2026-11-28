import React from 'react';

export default function GradientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10"
      style={{
        backgroundColor: 'var(--color-bg)',
        backgroundImage:
          'radial-gradient(circle at 1px 1px, oklch(0.26 0.01 280 / 0.35) 1px, transparent 0)',
        backgroundSize: '28px 28px',
      }}
    />
  );
}
