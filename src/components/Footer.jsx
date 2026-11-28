import logo from '/assets/logo.png';
import { FaGithub, FaLinkedin, FaArrowUp } from 'react-icons/fa';
import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';

const footerLinks = [
  { name: 'Home', slug: '/' },
  { name: 'About', slug: '/about' },
  { name: 'Tech Stack', slug: '/tech-stack' },
  { name: 'Projects', slug: '/projects' },
  { name: 'Organizations', slug: '/organizations' },
  { name: 'Publications', slug: '/publications' },
  { name: 'Achievements & Events', slug: '/achievements-events' },
];

const Footer = () => {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScroll(window.scrollY > 200);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto w-full max-w-6xl px-6 py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <NavLink to="/" aria-label="Go to homepage" className="flex items-center gap-3">
            <img src={logo} alt="Logo" className="h-10 w-10 rounded-md" loading="lazy" />
            <span className="flex flex-col font-mono text-sm text-ink">
              <span>{'{403}'}</span>
              <span className="text-text-muted">devsdenepal</span>
            </span>
          </NavLink>

          <div className="flex flex-col gap-1 text-sm text-text-paragraph">
            <span>+977 98093892xx</span>
            <span>gautamn7822@gmail.com</span>
          </div>

          <div className="flex gap-4">
            <a
              href="https://github.com/devsdenepal"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-text-paragraph hover:text-primary"
            >
              <FaGithub size={22} />
            </a>
            <a
              href="https://linkedin.com/in/devsdenepal"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-text-paragraph hover:text-primary"
            >
              <FaLinkedin size={22} />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-6 border-t border-border pt-6 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {footerLinks.map((link) => (
              <li key={link.slug}>
                <NavLink
                  to={link.slug}
                  end={link.slug === '/'}
                  className="text-sm text-text-muted hover:text-primary"
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>

          {showScroll && (
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="inline-flex h-10 w-10 items-center justify-center self-end rounded-full bg-primary text-primary-dark shadow-md hover:bg-primary-hover md:self-auto"
            >
              <FaArrowUp />
            </button>
          )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
