import React from 'react';
import './Projects.css';

const Projects = () => {
  const projectsData = [
    {
      title: 'VectraHire - GenAI Interview preparation Platform',
      description: 'An AI-powered platform that helps candidates prepare smarter by analyzing resumes against job descriptions and generating relevant interview questions. Designed with a modular structure to ensure a smooth, scalable, and intuitive user experience. Includes a smart dashboard for tracking progress and managing interview preparation efficiently.',
      tech: ['MERN Stack', 'Google Gemini 2.5 Flash', 'Zod', 'MongoDB', 'Axios', 'JWT', 'Postman'],
      image: '/assets/project-ai.jpg', // Path relative to public folder
    //   live: '#',
      github: 'https://github.com/MoizKhan2903/VectraHire'
    },
    {
      title: 'BiteStream',
      description: 'A full-stack MERN video-sharing platform for food enthusiasts. Features JWT authentication, role-based access control, and a dynamic feed for short-form food reels.',
      tech: ['MERN Stack', 'Imagekit', 'Axios', 'JWT', 'Bcrypt.js', 'Postman'],
      image: '/assets/project-stream.jpg',
    //   live: '#',
      github: 'https://github.com/MoizKhan2903/BiteStream'
    },
    {
      title: 'AI Automated Code Reviewer',
      description: 'Intelligent code analysis tool powered by AI. Automatically detects smells, suggests refactors, and ensures coding standards are met on every commit.',
      tech: ['MERN Stack', 'Generative API', 'Prism.js', 'Axios', 'Postman'],
      image: '/assets/project-reviewer.jpg',
      github: 'https://github.com/MoizKhan2903/Code_Reviewer'
    },
    {
        title: 'Task Management API',
        description: 'A high-performance RESTful service built to demonstrate a transition from MERN to .NET. Features CRUD operations, Entity Framework In-Memory DB, and automated Swagger/OpenAPI documentation. ',
        tech: ['C# (.NET 10)', 'ASP.NET Core', 'Entity Framework Core', 'Swagger/OpenAPI', 'Postman'],
        image: '/assets/project-tasks.jpg',
        github: 'https://github.com/MoizKhan2903/task-management-api'
    }
  ];

  return (
    <section id="projects">
      <h2 className="section-title">Featured Projects</h2>
      <div className="projects-grid">
        {projectsData.map((project, idx) => (
          <div key={idx} className="glass-card project-card">
            <div className="project-image-container">
              <img 
                src={project.image} 
                alt={`${project.title} screenshot`} 
                className="project-image"
                onError={(e) => { e.target.src = 'https://via.placeholder.com/600x400?text=Project+Preview'; }} // Fallback if image is missing
              />
            </div>
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tech">
                {project.tech.map((t, tIdx) => (
                  <span key={tIdx}>{t}</span>
                ))}
              </div>
              <div className="project-links">
                {/* <a href={project.live} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">Live Demo</a> */}
                <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">GitHub</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;