import React from 'react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    { title: 'Languages', skills: ['Java (OOPs, DSA)', ' JavaScript (ES6+)', 'HTML5', 'CSS3', 'TypeScript'] },
    { title: 'Frontend', skills: ['React', 'Next.js', 'SCSS', 'Tailwind CSS', 'Bootstrap', 'GSAP', 'Responsive Design'] },
    { title: 'Backend', skills: ['Node.js', 'Express.js', 'RESTful APIs', 'JWT', 'Bcrypt', 'Zod'] },
    { title: 'Database & ODM', skills: ['MongoDB', 'Mongoose', 'MySQL'] },
    { title: 'GenAI & Cloud', skills: ['Google Gemini SDK (Gemini 2.5 flash)', 'AWS (S3, EC2 basics)', 'OpenAI API Integration', 'Cloud Storage'] },
    { title: 'Tools & DevOps', skills: ['Git & Github Actions (CI/CD Pipelines)', 'Multer', 'Puppeteer', 'Postman', 'Vercel', 'Netlify'] },
    { title: 'Other', skills: ['API Security', 'Third-Party API Integration', 'Agile Methodology', 'Code Review'] }
  ];

  return (
    <section id="skills">
      <h2 className="section-title">Skills & Tech Stack</h2>
      <div className="skills-grid">
        {skillCategories.map((category, idx) => (
          <div key={idx} className="glass-card skill-card">
            <h3>{category.title}</h3>
            <div className="skill-tags">
              {category.skills.map((skill, sIdx) => (
                <span key={sIdx} className="skill-tag">{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;