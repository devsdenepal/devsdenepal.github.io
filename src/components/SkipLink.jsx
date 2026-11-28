import React from 'react';

// Skip-to-content link for keyboard / screen-reader users.
// Visually hidden until focused, then appears at the top of the page.
const SkipLink = () => (
  <a
    href="#main-content"
    className="skip-link"
    style={{
      position: 'absolute',
      top: '-10000px',
      left: '0',
      zIndex: 99999,
      background: colorPrimary(),
      color: '#fff',
      padding: '0.75rem 1.5rem',
      textDecoration: 'none',
      fontFamily: '"Poppins", sans-serif',
      fontSize: '1rem',
      fontWeight: 600,
      borderRadius: '0 0 0.5rem 0.5rem',
      transform: 'translateY(-100%)',
      transition: 'transform 0.2s ease, top 0.2s ease',
    }}
    onFocus={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.top = '0.5rem';
    }}
    onBlur={(e) => {
      e.currentTarget.style.transform = 'translateY(-100%)';
      e.currentTarget.style.top = '-10000px';
    }}
  >
    Skip to content
  </a>
);

function colorPrimary() {
  return 'var(--color-primary)';
}

export default SkipLink;
