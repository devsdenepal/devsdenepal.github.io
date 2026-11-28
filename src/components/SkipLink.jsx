import React from 'react';

const SkipLink = () => (
  <a
    href="#main-content"
    className="absolute left-0 top-[-10000px] z-[9999] -translate-y-full rounded-b-md bg-primary px-6 py-3 font-body text-base font-semibold text-primary-dark no-underline transition-[transform,top] duration-75 ease-out focus:top-2 focus:translate-y-0"
  >
    Skip to content
  </a>
);

export default SkipLink;
