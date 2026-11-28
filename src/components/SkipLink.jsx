import React from 'react';

// Keyboard and screen-reader shortcut to the main content.
const SkipLink = () => (
  <a
    href="#main-content"
    className="skip-link"
    style={{
      position: 'absolute',
      top: '-10000px',
      left: '0',
      zIndex: 9999,
      background: 'var(--color-primary)',
      color: 'var(--color-primary-dark)',
      padding: '0.75rem 1.5rem',
      textDecoration: 'none',
      fontFamily: 'var(--font-family-body)',
      fontSize: 'var(--text-base)',
      fontWeight: 600,
      borderRadius: '0 0 var(--radius-md) var(--radius-md)',
      transform: 'translateY(-100%)',
      transition: 'transform 75ms ease-out, top 75ms ease-out',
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

export default SkipLink;
