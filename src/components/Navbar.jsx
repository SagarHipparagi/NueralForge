import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, LogIn } from 'lucide-react';
import Button from './Button';
import './Navbar.css';

const Navbar = () => {
  return (
    <header className="navbar-container glass">
      <div className="container nav-content">
        <Link to="/" className="nav-logo">
          <div className="logo-icon">
            <BookOpen size={24} color="var(--accent-primary)" />
          </div>
          <span className="logo-text">Capabl</span>
        </Link>
        <nav className="nav-links">
          <Link to="/courses" className="nav-link">Courses</Link>
          <Link to="/faq" className="nav-link">FAQ</Link>
          <Link to="/contact" className="nav-link">Contact</Link>
        </nav>
        <div className="nav-actions">
          <Button variant="text" className="nav-login">
            <LogIn size={18} style={{ marginRight: '8px' }} />
            Log In
          </Button>
          <Button variant="accent">Sign Up</Button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
