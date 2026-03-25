import React from 'react';

const TermsPage = () => {
  return (
    <div className="section container max-w-prose">
      <h1 style={{ marginBottom: '40px' }}>Terms of Service</h1>
      
      <div className="legal-content">
        <p>Last Updated: October 2023</p>
        
        <h2 style={{ marginTop: '32px', marginBottom: '16px', fontSize: '1.5rem' }}>1. Acceptance of Terms</h2>
        <p style={{ marginBottom: '16px', color: 'var(--text-secondary)' }}>
          By accessing and using Capabl ("the Service"), you accept and agree to be bound by the terms and provision of this agreement.
        </p>

        <h2 style={{ marginTop: '32px', marginBottom: '16px', fontSize: '1.5rem' }}>2. Use License</h2>
        <p style={{ marginBottom: '16px', color: 'var(--text-secondary)' }}>
          Permission is granted to temporarily download one copy of the materials (information or software) on Capabl's website for personal, non-commercial transitory viewing only.
        </p>
        <ul style={{ listStyleType: 'disc', paddingLeft: '20px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
          <li>You may not modify or copy the materials;</li>
          <li>You may not use the materials for any commercial purpose;</li>
          <li>You may not attempt to decompile or reverse engineer any software;</li>
          <li>You may not remove any copyright or other proprietary notations.</li>
        </ul>

        <h2 style={{ marginTop: '32px', marginBottom: '16px', fontSize: '1.5rem' }}>3. Disclaimer</h2>
        <p style={{ marginBottom: '16px', color: 'var(--text-secondary)' }}>
          The materials on Capabl's website are provided on an 'as is' basis. Capabl makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
        </p>
      </div>
    </div>
  );
};

export default TermsPage;
