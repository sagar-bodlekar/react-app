import React from 'react';
import './Projects.css';

const Projects = () => {
  const projects = [
    { title: 'E-Commerce Platform', description: 'Full-featured online shopping platform with secure payment integration', image: 'https://via.placeholder.com/600x400?text=E-Commerce', tags: ['React', 'Node.js', 'MongoDB'], link: '#' },
    { title: 'AI Chatbot Application', description: 'Intelligent conversational AI with natural language processing', image: 'https://via.placeholder.com/600x400?text=AI+Chatbot', tags: ['Python', 'TensorFlow', 'React'], link: '#' },
    { title: 'Financial Dashboard', description: 'Real-time data visualization and analytics dashboard', image: 'https://via.placeholder.com/600x400?text=Dashboard', tags: ['Vue.js', 'D3.js', 'WebSocket'], link: '#' },
    { title: 'Social Media App', description: 'Modern social networking platform with real-time updates', image: 'https://via.placeholder.com/600x400?text=Social+App', tags: ['React Native', 'Firebase', 'GraphQL'], link: '#' }
  ];
  return (
    <div className="projects-page">
      <div className="hero-section">
        <h1>My Projects</h1>
        <p>Showcasing my latest work and achievements</p>
      </div>
      <div className="projects-grid">
        {projects.map((p, i) => (
          <div key={i} className="project-card">
            <div className="project-image"><img src={p.image} alt={p.title} /></div>
            <div className="project-content">
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <div className="project-tags">
                {p.tags.map((t, j) => <span key={j} className="tag">{t}</span>)}
              </div>
              <a href={p.link} className="project-link">View Project</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;