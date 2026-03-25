import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Shield, Zap } from 'lucide-react';
import Button from '../components/Button';
import CourseCard from '../components/CourseCard';
import { courses } from '../data/courses';
import './LandingPage.css';

const LandingPage = () => {
  const featuredCourses = courses.slice(0, 3);

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section section">
        <div className="container text-center hero-content">
          <div className="badge-pill">🚀 The future of tech education</div>
          <h1 className="hero-title">
            Master the skills that <br />
            <span className="gradient-text">shape tomorrow.</span>
          </h1>
          <p className="hero-subtitle max-w-prose">
            Join thousands of learners building real-world skills with top industry experts. 
            Elevate your career with Capabl's premium courses.
          </p>
          <div className="hero-actions">
            <Link to="/courses">
              <Button variant="primary" style={{ padding: '16px 32px', fontSize: '1.125rem' }}>
                Explore Courses
                <ArrowRight size={20} style={{ marginLeft: '8px' }} />
              </Button>
            </Link>
          </div>
        </div>
        
        {/* Abstract Background Elements */}
        <div className="hero-glow hero-glow-1"></div>
        <div className="hero-glow hero-glow-2"></div>
      </section>

      {/* Why Capabl Section */}
      <section className="features-section section">
        <div className="container">
          <div className="section-header text-center">
            <h2>Why learn with Capabl?</h2>
            <p className="max-w-prose">We provide a premium, structured learning experience designed for high-achievers.</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card glass">
              <div className="feature-icon"><Zap size={28} /></div>
              <h3>Industry-Led Curriculum</h3>
              <p>Learn exactly what companies are looking for with courses designed by FAANG engineers.</p>
            </div>
            <div className="feature-card glass">
              <div className="feature-icon"><CheckCircle2 size={28} /></div>
              <h3>Project-Based Learning</h3>
              <p>Build real-world applications and a standout portfolio that gets you hired.</p>
            </div>
            <div className="feature-card glass">
              <div className="feature-icon"><Shield size={28} /></div>
              <h3>Verified Certificates</h3>
              <p>Earn industry-recognized certificates upon completion to showcase your skills.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="featured-courses-section section">
        <div className="container">
          <div className="section-header flex items-center justify-between" style={{ marginBottom: '40px' }}>
            <div className="header-text">
              <h2>Featured Courses</h2>
              <p>Start your learning journey today.</p>
            </div>
            <Link to="/courses" className="view-all-link">
              View all courses <ArrowRight size={16} />
            </Link>
          </div>
          
          <div className="courses-grid">
            {featuredCourses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section section">
        <div className="container">
          <div className="cta-card glass text-center">
            <h2>Start your learning journey today</h2>
            <p className="max-w-prose" style={{ marginBottom: '32px' }}>
              Join thousands of learners building real-world skills.
            </p>
            <Link to="/courses">
              <Button variant="primary">Browse All Courses</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
