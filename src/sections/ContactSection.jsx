import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export default function ContactSection() {
  return (
    <section id="contact" className="page-section relative z-10" style={{ backgroundColor: 'var(--color-surface)' }}>
      <div className="max-w-3xl mx-auto px-6 text-center">
        <span className="section-label">Get in touch</span>
        <h2 className="mb-6">Let's talk</h2>
        <p className="mb-8 text-base text-text-muted leading-relaxed">
          Email{' '}
          <a href="mailto:gautamn7822@gmail.com" className="text-accent hover:text-accent-2">
            gautamn7822@gmail.com
          </a>
          &nbsp;|&nbsp;
          GitHub{' '}
          <a href="https://github.com/devsdenepal" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent-2">
            github.com/devsdenepal
          </a>
          &nbsp;|&nbsp;
          LinkedIn{' '}
          <a href="https://linkedin.com/in/devsdenepal" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent-2">
            linkedin.com/in/devsdenepal
          </a>
        </p>
        <p className="text-base text-text-muted">
          I am open to internships, freelance work, and collaboration.
          {/* TODO: review this line - confirm what you are open to before publishing. */}
        </p>
      </div>
    </section>
  );
}
