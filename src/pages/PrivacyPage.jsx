import React from 'react';

const PrivacyPage = () => {
  return (
    <div className="section container max-w-prose">
      <h1 style={{ marginBottom: '40px' }}>Privacy Policy</h1>
      
      <div className="legal-content">
        <p>Last Updated: October 2023</p>
        
        <h2 style={{ marginTop: '32px', marginBottom: '16px', fontSize: '1.5rem' }}>1. Information We Collect</h2>
        <p style={{ marginBottom: '16px', color: 'var(--text-secondary)' }}>
          We collect information that you provide directly to us, including when you create an account, update your profile, participate in the interactive features of our services, make a purchase, or communicate with us.
        </p>

        <h2 style={{ marginTop: '32px', marginBottom: '16px', fontSize: '1.5rem' }}>2. How We Use Your Information</h2>
        <p style={{ marginBottom: '16px', color: 'var(--text-secondary)' }}>
          We use the information we collect to provide, maintain, and improve our services. We also use it to communicate with you, process your payments, and personalize your experience.
        </p>

        <h2 style={{ marginTop: '32px', marginBottom: '16px', fontSize: '1.5rem' }}>3. Information Sharing</h2>
        <p style={{ marginBottom: '16px', color: 'var(--text-secondary)' }}>
          We do not share your personal information with third parties except as described in this privacy policy or with your consent. We may share information with vendors, consultants, and other service providers who need access to such information to carry out work on our behalf.
        </p>

        <h2 style={{ marginTop: '32px', marginBottom: '16px', fontSize: '1.5rem' }}>4. Security</h2>
        <p style={{ marginBottom: '16px', color: 'var(--text-secondary)' }}>
          We take reasonable measures to help protect information about you from loss, theft, misuse and unauthorized access, disclosure, alteration and destruction.
        </p>
      </div>
    </div>
  );
};

export default PrivacyPage;
