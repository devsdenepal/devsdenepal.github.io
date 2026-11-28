import logo from '/assets/logo.png';
import { NavLink } from 'react-router-dom';
import React, { useState } from 'react';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import { RiMenuFill, RiCloseLine } from 'react-icons/ri';
import { EASE_ENTER } from '../lib/motion';

const NavList = [
  { name: 'Home', slug: '/' },
  { name: 'About', slug: '/about' },
  { name: 'Tech Stack', slug: '/tech-stack' },
  { name: 'Projects', slug: '/projects' },
  { name: 'Organizations', slug: '/organizations' },
  { name: 'Publications', slug: '/publications' },
  { name: 'Achievements & Events', slug: '/achievements-events' },
];

const NavBar = () => {
  const [show, setShow] = useState(false);

  return (
    <Motion.nav
      className="sticky top-0 z-50 border-b border-border bg-surface"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EASE_ENTER }}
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
          <span className="font-mono text-sm text-ink">devsdenepal</span>
        </NavLink>

        <ul className="hidden items-center gap-6 md:flex">
          {NavList.map((item) => (
            <li key={item.slug}>
              <NavLink
                to={item.slug}
                end={item.slug === '/'}
                className={({ isActive }) =>
                  `font-mono text-sm transition-colors duration-tactile ease-enter ${
                    isActive ? 'text-primary' : 'text-text-paragraph hover:text-primary'
                  }`
                }
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {show && (
          <Motion.div
            key="mobile-menu"
            className="fixed inset-0 z-[60] flex origin-top flex-col gap-6 bg-surface p-6 md:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: EASE_ENTER }}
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
                    onClick={() => setShow(false)}
                    className={({ isActive }) =>
                      `block font-mono text-lg transition-colors duration-tactile ease-enter ${
                        isActive ? 'text-primary' : 'text-text-paragraph hover:text-primary'
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </Motion.div>
        )}
      </AnimatePresence>
    </Motion.nav>
  );
};

export default NavBar;
