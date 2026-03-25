import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, User } from 'lucide-react';
import Button from './Button';
import './CourseCard.css';

const CourseCard = ({ course }) => {
  return (
    <div className="course-card">
      <div className="course-thumb">
        <img src={course.thumbnail} alt={course.title} />
        <div className="course-level">{course.level}</div>
      </div>
      <div className="course-content">
        <h3 className="course-title">{course.title}</h3>
        <p className="course-desc">{course.description}</p>
        <div className="course-meta">
          <span className="meta-item">
            <User size={14} /> {course.instructor}
          </span>
          <span className="meta-item">
            <Clock size={14} /> {course.duration}
          </span>
        </div>
        <div className="course-footer">
          <span className="course-price">{course.price}</span>
          <Link to={`/courses/${course.id}`}>
            <Button variant="outline" className="enroll-btn">View Details</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
