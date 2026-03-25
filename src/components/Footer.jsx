import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="container footer-content">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <BookOpen size={24} color="var(--accent-primary)" />
            <span>Capabl</span>
          </Link>
          <p className="footer-desc">
            Empowering the next generation of tech leaders with world-class education and hands-on experience.
          </p>
          <div className="footer-social">
            <a href="#" aria-label="Twitter">Twitter</a>
            <a href="#" aria-label="LinkedIn">LinkedIn</a>
            <a href="#" aria-label="GitHub">GitHub</a>
          </div>
        </div>
        
        <div className="footer-links">
          <div className="link-group">
            <h4>Platform</h4>
            <Link to="/courses">Browse Courses</Link>
            <Link to="/pricing">Pricing</Link>
            <Link to="/instructors">Find Instructors</Link>
          </div>
          <div className="link-group">
            <h4>Support</h4>
            <Link to="/faq">FAQ</Link>
            <Link to="/contact">Contact Us</Link>
            <Link to="/help">Help Center</Link>
          </div>
          <div className="link-group">
            <h4>Legal</h4>
            <Link to="/terms">Terms of Service</Link>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/cookies">Cookie Policy</Link>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>&copy; {new Date().getFullYear()} Capabl. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
