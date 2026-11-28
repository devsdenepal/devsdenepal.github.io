import React, { useEffect, useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import SkipLink from './SkipLink';
import { EASE_ENTER } from '../lib/motion';

const Layout = ({ children }) => {
  const location = useLocation();
  const [ready, setReady] = useState(() => document.readyState === 'complete');

  useEffect(() => {
    if (document.readyState === 'complete') {
      setReady(true);
      return undefined;
    }

    const handleLoad = () => setReady(true);
    window.addEventListener('load', handleLoad);
    return () => window.removeEventListener('load', handleLoad);
  }, []);

  return (
    <>
      <SkipLink />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <Motion.div
          key={location.pathname}
          className="mx-auto w-full max-w-6xl px-6"
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.4, ease: EASE_ENTER }}
        >
          {children}
        </Motion.div>
      </main>
    </>
  );
};

export default Layout;
