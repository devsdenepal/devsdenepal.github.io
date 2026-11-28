import React from 'react';
import SkipLink from './SkipLink';

const Layout = ({ children }) => (
  <>
    <SkipLink />
    <main id="main-content" tabIndex={-1} className="outline-none">
      <div className="mx-auto w-full max-w-6xl px-6">{children}</div>
    </main>
  </>
);

export default Layout;
