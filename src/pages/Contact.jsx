import React from 'react';
import { useDocumentMeta } from '../lib/useDocumentMeta';

const ContactPage = () => {
  useDocumentMeta(
    'Contact - Dev Gautam Kumar',
    'Email, GitHub, and LinkedIn links for Dev Gautam Kumar.'
  );

  return (
    <section className="page-section mx-auto max-w-3xl px-6">
      <h1 className="mb-4">Contact</h1>
      <p className="mb-6 text-base leading-relaxed text-text-paragraph">
        Email{' '}
        <a
          href="mailto:gautamn7822@gmail.com"
          className="text-accent hover:text-primary-tint"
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
          className="text-accent hover:text-primary-tint"
        >
          github.com/devsdenepal
        </a>
        {' | '}
        LinkedIn{' '}
        <a
          href="https://linkedin.com/in/devsdenepal"
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent hover:text-primary-tint"
        >
          linkedin.com/in/devsdenepal
        </a>
      </p>
      <p className="text-base leading-relaxed text-text-paragraph">
        I am open to software engineering roles, freelance work, and collaboration.
      </p>
    </section>
  );
};

export default ContactPage;
