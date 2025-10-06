import React from 'react';

const Hero = () => {
  const scrollToCourses = () => {
    const element = document.getElementById('courses');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <h1>Learn Without Limits</h1>
          <p>
            Start, switch, or advance your career with thousands of courses, 
            Professional certificates, and degrees from world-class universities 
            and companies.
          </p>
          <button className="cta-button" onClick={scrollToCourses}>
            Enroll Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;