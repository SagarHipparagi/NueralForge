import React from 'react';
import CourseCard from '../components/CourseCard';
import { courses } from '../data/courses';

const CourseListPage = () => {
  return (
    <div className="section container">
      <div className="section-header" style={{ marginBottom: '48px' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '16px' }}>Browse Courses</h1>
        <p className="max-w-prose" style={{ fontSize: '1.125rem' }}>
          Explore our premium catalog of industry-led courses designed to elevate your career.
        </p>
      </div>

      <div className="courses-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '32px'
      }}>
        {courses.map(course => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
};

export default CourseListPage;
