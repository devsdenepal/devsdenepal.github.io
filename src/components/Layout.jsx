import React from 'react';
import { Container } from 'react-bootstrap';
import SkipLink from './SkipLink';

// Layout wrapper provides a consistent page shell:
// skip link, main landmark, and constrained content container.
// Pages pass their children as the sole prop.
const Layout = ({ children }) => {
  return (
    <>
      <SkipLink />
      <main id="main-content" role="main" tabIndex={-1} style={{ outline: 'none' }}>
        <Container style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
          {children}
        </Container>
      </main>
    </>
  );
};

export default Layout;
