import React from 'react';
import { useDocumentMeta } from '../lib/useDocumentMeta';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const ContactPage = () => {
  useDocumentMeta('Contact - Dev Gautam Kumar');

  return (
    <section className="page-section">
      <h1 className="mb-4">Contact</h1>
      <p className="mb-6 text-base leading-relaxed text-text-paragraph">
        Email{' '}
        <a
          href="mailto:gautamn7822@gmail.com"
          className="text-primary hover:text-primary-hover"
        >
          gautamn7822@gmail.com
        </a>
      </p>
      <p className="mb-6 text-base leading-relaxed text-text-paragraph">
        GitHub{' '}
        <a
          href="https://github.com/devsdenepal"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:text-primary-hover"
        >
          github.com/devsdenepal
        </a>
        &nbsp;|&nbsp;
        LinkedIn{' '}
        <a
          href="https://linkedin.com/in/devsdenepal"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:text-primary-hover"
        >
          linkedin.com/in/devsdenepal
        </a>
      </p>
      <p className="text-base leading-relaxed text-text-paragraph">
        I am open to internships, freelance work, and collaboration.{' '}
        {/* TODO: review this line - confirm what you are open to before publishing. */}
      </p>
    </section>
  );
};

export default ContactPage;
