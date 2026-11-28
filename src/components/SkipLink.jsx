import React from 'react';

const SkipLink = () => (
  <a
    href="#main-content"
    className="fixed left-4 top-2 z-[9999] -translate-y-24 rounded-md bg-accent px-4 py-2 font-body text-sm font-semibold text-bg shadow-md transition-transform focus:translate-y-0"
  >
    Skip to content
  </a>
);

export default SkipLink;
