import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Clock, User, Award, CheckCircle } from 'lucide-react';
import Button from '../components/Button';
import Accordion from '../components/Accordion';
import { courses } from '../data/courses';
import './CourseDetailPage.css';

const CourseDetailPage = () => {
  const { id } = useParams();
  const course = courses.find(c => c.id === id) || courses[0]; // Fallback if not found for demo

  return (
    <div className="course-detail-page">
      {/* Hero */}
      <div className="course-hero">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-info">
              <div className="course-badge">{course.level}</div>
              <h1 className="course-title-lg">{course.title}</h1>
              <p className="course-subtitle">{course.description}</p>
              
              <div className="course-stats">
                <span className="stat"><Star size={16} fill="var(--accent-primary)" color="var(--accent-primary)" /> {course.rating} ({course.reviews} reviews)</span>
                <span className="stat"><User size={16} /> {course.instructor}</span>
                <span className="stat"><Clock size={16} /> {course.duration}</span>
              </div>
            </div>
            
            {/* Sticky Pricing Card for Desktop */}
            <div className="pricing-col hide-mobile">
              <div className="pricing-card glass sticky">
                <img src={course.thumbnail} alt={course.title} className="pricing-img" />
                <div className="pricing-content">
                  <div className="price-tag">{course.price}</div>
                  <Button variant="primary" style={{ width: '100%', marginBottom: '16px' }}>
                    Enroll Now
                  </Button>
                  <p className="money-back">14-day money-back guarantee</p>
                  
                  <ul className="includes-list">
                    <li><CheckCircle size={16} /> Full lifetime access</li>
                    <li><CheckCircle size={16} /> Access on mobile and TV</li>
                    <li><Award size={16} /> Certificate of completion</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container section course-content-grid">
        <div className="main-col">
          <section className="detail-section">
            <h2>What you'll learn</h2>
            <div className="learning-grid">
              <div className="learning-item"><CheckCircle size={20} className="check-icon" /> Build real-world applications</div>
              <div className="learning-item"><CheckCircle size={20} className="check-icon" /> Master foundational concepts</div>
              <div className="learning-item"><CheckCircle size={20} className="check-icon" /> Prepare for technical interviews</div>
              <div className="learning-item"><CheckCircle size={20} className="check-icon" /> Best practices & design patterns</div>
            </div>
          </section>

          <section className="detail-section">
            <h2>Course Curriculum</h2>
            <Accordion items={course.curriculum} />
          </section>

          <section className="detail-section">
            <h2>About the Instructor</h2>
            <div className="instructor-card glass">
              <div className="instructor-avatar">
                <User size={40} />
              </div>
              <div className="instructor-info">
                <h3>{course.instructor}</h3>
                <p>Senior Engineer & Educator</p>
                <div className="instructor-bio">
                  A passionate educator with over 10 years of industry experience working at top tech firms. Dedicated to helping students break into the tech industry.
                </div>
              </div>
            </div>
          </section>
        </div>
        
        {/* Mobile Pricing Card */}
        <div className="pricing-col show-mobile">
          <div className="pricing-card glass">
            <div className="pricing-content">
              <div className="price-tag">{course.price}</div>
              <Button variant="primary" style={{ width: '100%', marginBottom: '16px' }}>
                Enroll Now
              </Button>
              <p className="money-back">14-day money-back guarantee</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailPage;
