import React from 'react';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      role: 'Frontend Developer Intern',
      company: 'Aimfortech Solutions LLP',
      duration: 'Jan 2025 - June 2025',
      points: [
        ' Engineered and optimized responsive React.js web dashboards, improving mobile performance metrics by 20% and reducing page load time across multiple device viewports.',
        ' Streamlined UI/UX workflows and implemented systematic frontend testing, reducing bug reports by 15% and increasing overall application stability.',
        'Collaborated in peer code reviews for 10+ components, enforcing React.js best practices and maintaining consistent code quality across the development team.',
        ' Developed reusable, modular React components integrated with RESTful backend APIs, contributing to a 30% reduction in UI development time for new features and enhancing maintainability of the codebase.'
      ]
    },
    {
      role: 'Educational Intern, Full stack Development',
      company: 'E-Skills Web',
      duration: 'Aug 2024 - Dec 2024',
      points: [
        'Developed responsive, user-friendly features with a focus on cross-device compatibility, enhancing overall user experience and accessibility.',
        ' Contributed to the development of scalable web applications by building and managing efficient database structures and ensuring seamless integration with frontend components.',
        'Designed and implemented APIs while actively troubleshooting and debugging issues to maintain smooth application performance and reliability.'
      ]
    }
  ];

  return (
    <section id="experience">
      <h2 className="section-title">Experience</h2>
      <div className="timeline">
        {experiences.map((exp, idx) => (
          <div key={idx} className="timeline-item glass-card">
            <div className="timeline-header">
              <div>
                <h3>{exp.role}</h3>
                <h4 className="company-text">{exp.company}</h4>
              </div>
              <span className="duration-tag">{exp.duration}</span>
            </div>
            <ul className="timeline-points">
              {exp.points.map((pt, pIdx) => (
                <li key={pIdx}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;