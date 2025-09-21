import React from 'react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with React frontend and Node.js backend. Implemented user authentication, payment processing, and inventory management.',
      image: '/ecom.jpeg',
      role: 'Full-stack Developer'
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A productivity application that helps users organize tasks with drag-and-drop functionality, reminders, and team collaboration features.',
      image: '/task-mana.jpeg',
      role: 'Frontend Developer'
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description: 'Real-time weather application that displays current conditions and forecasts using data from a weather API with interactive maps.',
      image: '/weather-dash.jpeg',
      role: 'UI/UX Developer'
    }
  ];

  return (
    <div className="projects-container">
      <h1>My Projects</h1>
      <div className="projects-grid">
        {projects.map(project => (
          <div key={project.id} className="project-card">
            <div className="project-image">
              <img src={project.image} alt={project.title} />
            </div>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p className="project-role">{project.role}</p>
              <p className="project-description">{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;