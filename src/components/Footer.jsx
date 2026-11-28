import logo from '/assets/logo.png';
import { FaGithub, FaLinkedin, FaArrowUp } from 'react-icons/fa';
import React, { useState, useEffect } from 'react';

const Footer = () => {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY > 200);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = [
    { name: 'Home', slug: '/' },
    { name: 'About', slug: '/about' },
    { name: 'Tech Stack', slug: '/tech-stack' },
    { name: 'Projects', slug: '/projects' },
    { name: 'Organizations', slug: '/organizations' },
    { name: 'Publications', slug: '/publications' },
    { name: 'Achievements & Events', slug: '/achievements-events' },
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <a href="/" className="footer-brand" aria-label="Go to homepage">
            <img src={logo} alt="Logo" loading='lazy' />
            <div className="footer-brand-text">
              <span className="footer-brand-main">{'{403}'}</span>
              <span className="footer-brand-username">devsdenepal</span>
            </div>
          </a>
          <div className="footer-contact">
            <div>+977 98093892xx</div>
            <div>gautamn7822@gmail.com</div>
          </div>
          <div className="footer-links">
            <a
              href="https://github.com/devsdenepal"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={22} />
            </a>
            <a
              href="https://linkedin.com/in/devsdenepal"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={22} />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <ul className="footer-nav">
            {footerLinks.map((link) => (
              <li key={link.slug}>
                <a href={link.slug}>{link.name}</a>
              </li>
            ))}
          </ul>
          {showScroll && (
            <button
              className="scroll-to-top"
              onClick={scrollToTop}
              aria-label="Scroll to top"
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
