import React from 'react';
import { FaGithub, FaLinkedin, FaMedium } from 'react-icons/fa';
import Magnetic from '../components/fx/Magnetic';

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="page-section relative z-10"
      style={{ backgroundColor: 'var(--color-surface)' }}
    >
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="mb-6">Let's talk</h2>
        <div className="mb-8 flex flex-col items-center justify-center gap-4">
          <Magnetic>
            <a
              href="mailto:gautamn7822@gmail.com"
              className="btn-primary inline-flex items-center gap-2"
            >
              gautamn7822@gmail.com
            </a>
          </Magnetic>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Magnetic>
              <a
                href="https://github.com/devsdenepal"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="icon-button"
              >
                <FaGithub size={22} />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="https://linkedin.com/in/devsdenepal"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="icon-button"
              >
                <FaLinkedin size={22} />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="https://medium.com/@devgautamkumar"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Medium"
                className="icon-button"
              >
                <FaMedium size={22} />
              </a>
            </Magnetic>
          </div>
          <a
            href="https://www.holopin.io/@devsdenepal"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-text-muted transition-colors hover:text-accent"
          >
            Holopin badges
          </a>
        </div>
        <p className="text-base text-text-muted">
          I am open to software engineering roles, freelance work, and collaboration.
        </p>
      </div>
    </section>
  );
}
