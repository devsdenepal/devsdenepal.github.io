import React from 'react';
import { useDocumentMeta } from '../lib/useDocumentMeta';

const ContactPage = () => {
  useDocumentMeta('Contact — Dev Gautam Kumar');

  return (
    <section className="page-section">
      <h1 className="mb-4">Contact</h1>
      <p className="text-base leading-relaxed text-text-paragraph">
        Email: gautamn7822@gmail.com
      </p>
    </section>
  );
};

export default ContactPage;