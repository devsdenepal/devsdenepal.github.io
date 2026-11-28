import logo from '/assets/logo.png';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import React, { useState, useEffect, useRef } from 'react';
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
  const openBtnRef = useRef(null);
  const closeBtnRef = useRef(null);
  const menuRef = useRef(null);

  const closeMenu = () => {
    setShow(false);
    requestAnimationFrame(() => {
      openBtnRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!show) return;

    closeBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu();
        return;
      }

      if (e.key === 'Tab' && menuRef.current) {
        const focusable = Array.from(
          menuRef.current.querySelectorAll(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !menuRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !menuRef.current.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [show]);

  const handleNavClick = (slug, e) => {
    if (!slug.startsWith('/#')) {
      setShow(false);
      return;
    }

    e.preventDefault();
    setShow(false);
    const hash = slug.slice(1); // "#work"

    if (location.pathname === '/') {
      window.history.replaceState(null, '', slug);
      scrollTo(hash, { immediate: false });
    } else {
      navigate(slug);
    }
  };

  return (
    <motion.nav
      aria-label="Primary navigation"
      className="sticky top-0 z-50 border-b border-border bg-surface"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <button
          ref={openBtnRef}
          type="button"
          onClick={() => setShow(true)}
          aria-label="Open menu"
          aria-expanded={show}
          aria-controls="mobile-navigation-dialog"
          className="icon-button md:hidden"
        >
          <RiMenuFill size={22} />
        </button>

        <NavLink to="/" className="flex items-center gap-3" onClick={() => setShow(false)}>
          <img src={logo} alt="Dev Gautam Kumar logo" className="h-10 w-10 rounded-md" width={40} height={40} />
          <span className="font-heading text-sm font-semibold text-text-heading">Dev Gautam Kumar</span>
          <span className="hidden text-xs text-text-muted sm:inline">devsdenepal</span>
        </NavLink>

        <ul className="hidden items-center gap-6 md:flex">
          {NavList.map((item) => {
            const isSectionActive =
              item.slug.startsWith('/#') &&
              location.pathname === '/' &&
              location.hash === item.slug.slice(1);

            return (
              <li key={item.slug}>
                <NavLink
                  to={item.slug}
                  end={item.slug === '/'}
                  onClick={(e) => handleNavClick(item.slug, e)}
                  className={({ isActive }) => {
                    const active = item.slug.startsWith('/#') ? isSectionActive : isActive;
                    return `text-sm font-medium transition-colors ${
                      active ? 'text-accent' : 'text-text-paragraph hover:text-accent'
                    }`;
                  }}
                >
                  {item.name}
                </NavLink>
              </li>
            );
          })}
          <li>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-semibold"
            >
              Resume
            </a>
          </li>
        </ul>
      </div>

      <AnimatePresence>
        {show && (
          <motion.div
            id="mobile-navigation-dialog"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            data-mobile-menu="true"
            key="mobile-menu"
            className="fixed inset-0 z-[60] flex origin-top flex-col gap-6 bg-surface p-6 md:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeMenu}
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
                      `block py-1 font-heading text-lg font-medium transition-colors ${
                        isActive && !item.slug.startsWith('/#')
                          ? 'text-accent'
                          : 'text-text-paragraph hover:text-accent'
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setShow(false)}
                  className="btn-primary inline-flex w-full items-center justify-center gap-1 rounded-lg px-4 py-2.5 text-base font-semibold"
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
