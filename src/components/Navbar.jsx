import logo from '/assets/logo.png';
import { NavLink } from 'react-router-dom';
import React, { useState } from 'react';
import { RiMenuFill, RiCloseLine } from 'react-icons/ri';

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
    <nav className="sticky top-0 z-50 border-b border-border bg-surface">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <button
          type="button"
          onClick={() => setShow(true)}
          aria-label="Open menu"
          aria-expanded={show}
          className="rounded-md p-2 text-text-paragraph hover:text-primary md:hidden"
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
                  `font-mono text-sm transition-colors duration-75 ${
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

      {show && (
        <div className="fixed inset-0 z-[60] flex flex-col gap-6 bg-surface p-6 md:hidden">
          <button
            type="button"
            onClick={() => setShow(false)}
            aria-label="Close menu"
            className="self-end rounded-md p-2 text-text-paragraph hover:text-primary"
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
                    `block font-mono text-lg ${isActive ? 'text-primary' : 'text-text-paragraph'}`
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
