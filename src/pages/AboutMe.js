import React from 'react';
import './AboutMe.css';

const AboutMe = () => {
  return (
    <div className="aboutme-page">
      <div className="hero-section">
        <h1>About Me</h1>
        <p>Passionate developer delivering professional web solutions.</p>
      </div>
      <div className="content-section">
        <h2>Experience</h2>
        <p>5+ years building full‑stack applications with React, Node.js, and modern cloud services.</p>
        <h2>Skills</h2>
        <ul className="skills-list">
          <li>React & Redux</li>
          <li>Node.js & Express</li>
          <li>TypeScript</li>
          <li>UI/UX Design</li>
          <li>CI/CD & DevOps</li>
        </ul>
      </div>
    </div>
  );
};

export default AboutMe;