import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import Button from '../components/Button';
import './ContactPage.css';

const ContactPage = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message. We will get back to you shortly!');
  };

  return (
    <div className="section container">
      <div className="section-header text-center max-w-prose" style={{ marginBottom: '60px' }}>
        <h1 style={{ marginBottom: '20px' }}>Get in Touch</h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)' }}>
          We love hearing from you! Whether you have a question about our courses, pricing, or anything else, our team is ready to answer all your questions.
        </p>
      </div>

      <div className="contact-grid">
        <div className="contact-info glass">
          <h2>Contact Information</h2>
          <p className="contact-desc">
            Fill out the form and our team will get back to you within 24 hours.
          </p>
          
          <div className="info-items">
            <div className="info-item">
              <Phone size={24} className="info-icon" />
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="info-item">
              <Mail size={24} className="info-icon" />
              <span>hello@capabl.in</span>
            </div>
            <div className="info-item">
              <MapPin size={24} className="info-icon" />
              <span>123 Innovation Drive<br />San Francisco, CA 94103</span>
            </div>
          </div>
        </div>

        <div className="contact-form-wrapper glass">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group grid-2">
              <div className="input-field">
                <label htmlFor="firstName">First Name</label>
                <input type="text" id="firstName" required placeholder="John" />
              </div>
              <div className="input-field">
                <label htmlFor="lastName">Last Name</label>
                <input type="text" id="lastName" required placeholder="Doe" />
              </div>
            </div>
            
            <div className="form-group">
              <div className="input-field">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" required placeholder="john@example.com" />
              </div>
            </div>
            
            <div className="form-group">
              <div className="input-field">
                <label htmlFor="subject">Subject</label>
                <input type="text" id="subject" required placeholder="How can we help?" />
              </div>
            </div>
            
            <div className="form-group">
              <div className="input-field">
                <label htmlFor="message">Message</label>
                <textarea id="message" rows="5" required placeholder="Write your message here..."></textarea>
              </div>
            </div>
            
            <Button variant="primary" type="submit" style={{ width: '100%' }}>
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
