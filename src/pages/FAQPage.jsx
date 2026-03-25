import React from 'react';
import Accordion from '../components/Accordion';
import { faqs } from '../data/courses';

const FAQPage = () => {
  return (
    <div className="section container">
      <div className="section-header text-center max-w-prose" style={{ marginBottom: '60px' }}>
        <h1 style={{ marginBottom: '20px' }}>Frequently Asked Questions</h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)' }}>
          Got questions? We've got answers. If you have some other questions, feel free to contact us.
        </p>
      </div>

      <div className="max-w-prose" style={{ margin: '0 auto' }}>
        <Accordion items={faqs} />
      </div>
    </div>
  );
};

export default FAQPage;
