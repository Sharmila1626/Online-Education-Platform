import React from 'react';
import { Code, Palette, ChartBar } from 'lucide-react';

const FeaturedCourses = () => {
  const courses = [
    {
      id: 1,
      icon: <Code size={40} />,
      title: 'Web Development Bootcamp',
      description: 'Learn modern web development with HTML, CSS, JavaScript, and React. Build real-world projects and become job-ready in 6 months.',
      price: '₹8,199'
    },
    {
      id: 2,
      icon: <Palette size={40} />,
      title: 'UI/UX Design Masterclass',
      description: 'Master the principles of user interface and user experience design. Create stunning digital products that users love.',
      price: '₹6,549'
    },
    {
      id: 3,
      icon: <ChartBar size={40} />,
      title: 'Data Science Fundamentals',
      description: 'Learn data analysis, visualization, and machine learning with Python and popular libraries. Start your data science journey today.',
      price: '₹10,699'
    }
  ];

  return (
    <section id="courses" className="featured-courses">
      <div className="container">
        <h2 className="section-title">Featured Courses</h2>
        <div className="courses-grid">
          {courses.map(course => (
            <div key={course.id} className="course-card">
              <div className="course-icon">{course.icon}</div>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <div className="course-price">{course.price}</div>
              <div className="price-note" style={{fontSize: '0.8rem', color: '#94a3b8', marginTop: '0.5rem'}}>
                Inclusive of all taxes
              </div>
              <button className="enroll-btn" style={{marginTop: '1rem'}}>Enroll Now</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCourses;