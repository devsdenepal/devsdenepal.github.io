import React, { useState, useEffect } from 'react';
import { FaGithub, FaLinkedin, FaMedium, FaArrowUp } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react'; // eslint-disable-line no-unused-vars
import logo from '/assets/logo.png';
import { scrollTo } from '../lib/smoothScroll.js';

const footerLinks = [
  { name: 'Work', slug: '/#work' },
  { name: 'Writing', slug: '/writing' },
  { name: 'About', slug: '/#about' },
  { name: 'Contact', slug: '/#contact' },
];

const Footer = () => {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScroll(window.scrollY > 200);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    scrollTo(0);
  };

  return (
    <motion.footer
      className="border-t border-border bg-surface"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <NavLink to="/" className="flex items-center gap-3">
            <img src={logo} alt="" className="h-10 w-10 rounded-md" loading="lazy" width={40} height={40} />
            <span className="flex flex-col text-sm">
              <span className="font-heading font-semibold text-text-heading">Dev Gautam Kumar</span>
              <span className="text-xs text-text-muted">devsdenepal</span>
            </span>
          </NavLink>

          <div className="flex flex-col gap-1 text-sm text-text-paragraph">
            <a href="mailto:gautamn7822@gmail.com" className="text-text-paragraph hover:text-accent">
              gautamn7822@gmail.com
            </a>
          </div>

          <div className="flex gap-4">
            <a
              href="https://github.com/devsdenepal"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="icon-button"
            >
              <FaGithub size={22} />
            </a>
            <a
              href="https://linkedin.com/in/devsdenepal"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="icon-button"
            >
              <FaLinkedin size={22} />
            </a>
            <a
              href="https://medium.com/@devgautamkumar"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Medium"
              className="icon-button"
            >
              <FaMedium size={22} />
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
                  className="text-sm text-text-muted transition-colors hover:text-accent"
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>

          <AnimatePresence>
            {showScroll && (
              <motion.button
                key="scroll-top"
                type="button"
                onClick={scrollToTop}
                aria-label="Scroll to top"
                className="inline-flex h-10 w-10 items-center justify-center self-end rounded-full bg-accent text-bg shadow-md transition-colors hover:bg-primary-tint active:scale-[0.97] md:self-auto"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <FaArrowUp />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
