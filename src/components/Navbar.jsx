import logo from '/assets/logo.png';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react'; // eslint-disable-line no-unused-vars
import { RiMenuFill, RiCloseLine } from 'react-icons/ri';
import { scrollTo } from '../lib/smoothScroll.js';

const NavList = [
  { name: 'Work', slug: '/#work' },
  { name: 'Writing', slug: '/writing' },
  { name: 'About', slug: '/#about' },
  { name: 'Contact', slug: '/#contact' },
];

const NavBar = () => {
  const [show, setShow] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (slug, e) => {
    e.preventDefault();
    setShow(false);
    const isHome = location.pathname === '/';
    if (isHome) {
      scrollTo(slug, { immediate: false });
    } else {
      navigate('/');
      // Scroll to hash after mount
      const handleScroll = () => {
        const hash = slug.startsWith('/') ? slug.slice(1) : slug;
        if (hash) {
          const el = document.getElementById(hash);
          if (el) {
            scrollTo(`#${hash}`, { immediate: false });
          }
        }
      };
      window.addEventListener('load', handleScroll, { once: true });
      setTimeout(handleScroll, 500);
    }
  };

  return (
    <motion.nav
      className="sticky top-0 z-50 border-b border-border bg-surface"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <button
          type="button"
          onClick={() => setShow(true)}
          aria-label="Open menu"
          aria-expanded={show}
          className="icon-button md:hidden"
        >
          <RiMenuFill size={22} />
        </button>

        <NavLink to="/" className="flex items-center gap-3" onClick={() => setShow(false)}>
          <img src={logo} alt="Logo" className="h-10 w-10 rounded-md" />
          <span className="font-mono text-sm text-ink">Dev Gautam Kumar</span>
          <span className="font-mono text-xs text-text-muted">devsdenepal</span>
        </NavLink>

        <ul className="hidden items-center gap-6 md:flex">
          {NavList.map((item) => (
            <li key={item.slug}>
              <NavLink
                to={item.slug}
                end={item.slug === '/'}
                onClick={(e) => handleNavClick(item.slug, e)}
                className={({ isActive }) =>
                  `font-mono text-sm transition-colors ${
                    isActive ? 'text-accent' : 'text-text-paragraph hover:text-accent'
                  }`
                }
              >
                {item.name}
              </NavLink>
            </li>
          ))}
          <li>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-1 rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent-2"
            >
              Resume
            </a>
          </li>
        </ul>
      </div>

      <AnimatePresence>
        {show && (
          <motion.div
            key="mobile-menu"
            className="fixed inset-0 z-[60] flex origin-top flex-col gap-6 bg-surface p-6 md:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              onClick={() => setShow(false)}
              aria-label="Close menu"
              className="icon-button self-end"
            >
              <RiCloseLine size={24} />
            </button>
            <ul className="flex flex-col gap-4">
              {NavList.map((item) => (
                <li key={item.slug}>
                  <NavLink
                    to={item.slug}
                    end={item.slug === '/'}
                    onClick={(e) => handleNavClick(item.slug, e)}
                    className={({ isActive }) =>
                      `block font-mono text-lg transition-colors ${
                        isActive ? 'text-accent' : 'text-text-paragraph hover:text-accent'
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                </li>
              ))}
              <li>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setShow(false)}
                  className="btn-primary inline-flex w-full items-center justify-center gap-1 rounded-md px-4 py-2 text-base font-medium"
                >
                  Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default NavBar;
